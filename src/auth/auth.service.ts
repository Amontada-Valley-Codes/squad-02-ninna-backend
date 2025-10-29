import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { MailService } from 'src/mail/mail.service';
import { InviteDto } from './dto/inivite.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private jwt: JwtService,
    private prisma: PrismaService,
    private mailService: MailService,
  ) { }

  // =========================================================
  // 🧩 AUTENTICAÇÃO BÁSICA
  // =========================================================

  /**
   * Valida credenciais do usuário verificando e-mail e senha.
   * @param email E-mail do usuário
   * @param password Senha em texto puro
   * @throws {UnauthorizedException} Caso credenciais sejam inválidas
   */
  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) throw new UnauthorizedException('Credenciais inválidas');
    if (!user.password)
      throw new UnauthorizedException('Usuário não possui senha definida');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new UnauthorizedException('Credenciais inválidas');

    return user;
  }

  /**
   * Realiza login e retorna o token JWT de autenticação.
   * @param dto Objeto contendo { email, password }
   * @returns Token JWT com dados do usuário
   */
  async login(dto) {
    const user = await this.validateUser(dto.email, dto.password);

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      companyId: user.companyId,
      startupId: user.startupId,
      status: user.status,
    };

    return { access_token: this.jwt.sign(payload) };
  }

  /**
   * Registra um novo usuário com senha criptografada.
   * @param dto Objeto contendo { name, email, password, role, companyId }
   * @returns Dados do usuário criado (sem senha)
   * @throws {ConflictException} Se o e-mail já estiver em uso
   */
  async register(dto) {
    const userExists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (userExists) throw new ConflictException('Email já está em uso');

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    return this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        password: hashedPassword,
        role: dto.role,
        companyId: dto.companyId,
      },
      select: { id: true, name: true, email: true, role: true, companyId: true },
    });
  }

  // =========================================================
  // ✉️ GESTÃO DE CONVITES
  // =========================================================

  /**
   * Cria um convite para um novo usuário vinculado à empresa e envia por e-mail.
   * @param dto Dados do convite ({ email, role })
   * @param companyId ID da empresa que está enviando o convite
   * @returns Mensagem de sucesso e link de convite
   */
  async createInvite(
  dto: InviteDto,
  companyId?: string,
  startupId?: string,
) {
  if (!companyId && !startupId) {
    throw new BadRequestException('É necessário fornecer companyId ou startupId');
  }

  const token = randomUUID();
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7); // expira em 7 dias

  const invite = await this.prisma.invite.create({
    data: {
      email: dto.email,
      role: dto.role,
      phone: dto.phone,
      companyId,
      startupId,
      token,
      expiresAt,
    },
  });

  const link = `https://plataforma-inovacao-squad02-front-e.vercel.app/signinInvite?token=${token}`;
  const zap = `https://plataforma-inovacao-squad02-front-e.vercel.app/signinInvite?token=${token}`;

  // Envia o e-mail de convite (sem bloquear o retorno)
  this.mailService
    .sendInviteEmail(dto.email, link)
    .catch((err) =>
      this.logger.error(
        `Erro ao enviar convite para ${dto.email}: ${err.message}`,
      ),
    );

  return {
    message: 'Convite criado com sucesso',
    inviteLink: link,
    zap,
  };
}


  /**
   * Registra um usuário a partir de um convite recebido.
   * @param dto Dados de registro ({ token, name, password })
   * @returns Mensagem de sucesso e ID do novo usuário
   * @throws {BadRequestException} Caso o convite seja inválido, expirado ou já usado
   */
  async registerViaInvite(dto) {
    const invite = await this.prisma.invite.findUnique({
      where: { token: dto.token },
    });

    if (!invite) throw new BadRequestException('Convite inválido');
    if (invite.used) throw new BadRequestException('Convite já usado');
    if (invite.expiresAt < new Date())
      throw new BadRequestException('Convite expirado');

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email: invite.email,
        password: hashedPassword,
        role: invite.role,
        companyId: invite.companyId,
        startupId: invite.startupId,
      },
      select: { id: true, name: true, email: true, role: true, companyId: true, startupId: true },
    });

    await this.prisma.invite.update({
      where: { id: invite.id },
      data: { used: true },
    });

    return { message: 'Usuário cadastrado com sucesso', userId: user.id };
  }

  // =========================================================
  // 🔑 RECUPERAÇÃO DE SENHA
  // =========================================================

  /**
   * Gera e envia um link de redefinição de senha por e-mail.
   * @param dto Objeto contendo { email }
   * @returns Mensagem de sucesso e link de redefinição
   */
  async forgotPassword(dto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) {
      return { message: 'Se o email existir, o link de recuperação será enviado.' };
    }

    const token = randomUUID();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 horas

    await this.prisma.passwordReset.upsert({
      where: { userId: user.id },
      update: { token, expiresAt },
      create: { userId: user.id, token, expiresAt },
    });

    const link = `http://localhost:3000/resetPassword?token=${token}`
    const zap = `https://localhost:3000/signinInvite?token=${token}`

    this.mailService
      .sendResetPasswordEmail(user.email, link)
      .catch((err) =>
        this.logger.error(`Erro ao enviar email de recuperação: ${err.message}`),
      );

    return {
      message: 'Link de recuperação gerado com sucesso. Válido por 24 horas.',
      resetLink: link,
      zap
    };
  }

  /**
   * Redefine a senha de um usuário a partir de um token de recuperação válido.
   * @param dto Objeto contendo { token, newPassword }
   * @returns Mensagem de confirmação de redefinição
   */
  async resetPassword(dto) {
    const record = await this.prisma.passwordReset.findUnique({
      where: { token: dto.token },
    });

    if (!record) throw new BadRequestException('Token inválido');
    if (record.expiresAt < new Date())
      throw new BadRequestException('Token expirado');

    const hashedPassword = await bcrypt.hash(dto.newPassword, 10);

    await this.prisma.user.update({
      where: { id: record.userId },
      data: { password: hashedPassword },
    });

    await this.prisma.passwordReset.delete({ where: { id: record.id } });

    return { message: 'Senha redefinida com sucesso' };
  }

  // =========================================================
  // ⚙️ SEED AUTOMÁTICO DO ADMIN
  // =========================================================

  /**
   * Cria um usuário administrador global a partir de variáveis de ambiente.
   * Executado automaticamente no `onModuleInit`.
   */
  async seedAdmin() {
    const senhaAdmin = process.env.ADMIN_PASSWORD;
    const nome_admin = process.env.ADMIN_NAME;
    const email_admin = process.env.ADMIN_EMAIL;

    if (!senhaAdmin) throw new Error('Senha não cadastrada nas variáveis');
    if (!nome_admin) throw new Error('Nome não cadastrado nas variáveis');
    if (!email_admin) throw new Error('Email não cadastrado nas variáveis');

    const passwordHash = await bcrypt.hash(senhaAdmin, 10);

    await this.prisma.user.upsert({
      where: { email: email_admin },
      update: {},
      create: {
        name: nome_admin,
        email: email_admin,
        password: passwordHash,
        role: 'ADMIN',
        companyId: null,
      },
    });

    this.logger.log('Admin global criado com sucesso!');
  }

  /**
   * Executa automaticamente ao iniciar o módulo — cria o admin se necessário.
   */
  async onModuleInit() {
    await this.seedAdmin();
  }
}
