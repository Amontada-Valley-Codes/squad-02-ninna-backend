import { BadRequestException, ConflictException, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { randomUUID } from 'crypto';
import { MailService } from 'src/mail/mail.service';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private jwt: JwtService,
    private prisma: PrismaService,
    private mailService: MailService
  ) { }

  async validateUser(email, password) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Credenciais inválidas');
    if (!user.password) throw new UnauthorizedException('Usuário não possui senha definida');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new UnauthorizedException('Credenciais inválidas');

    return user;
  }

  async login(dto) {
    const user = await this.validateUser(dto.email, dto.password);
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      companyId: user.companyId,
      status: user.status
    };
    return { access_token: this.jwt.sign(payload) };
  }

  async register(dto) {
    const userExists = await this.prisma.user.findUnique({ where: { email: dto.email } });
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

  async createInvite(dto, companyId) {
  const token = randomUUID();
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  const invite = await this.prisma.invite.create({
    data: {
      email: dto.email,
      role: dto.role,
      companyId,
      token,
      expiresAt,
    },
  });

  const link = `http://localhost:3000/signinInvite?token=${token}`;

  // Envia o e-mail em background (sem atrasar o retorno)
  this.mailService
    .sendInviteEmail(dto.email, link)
    .catch(err =>
      this.logger.error(`Erro ao enviar convite para ${dto.email}: ${err.message}`)
    );

  // Retorna imediatamente o link do convite
  return {
    message: 'Convite criado com sucesso',
    inviteLink: link,
  };
}



  async registerViaInvite(dto) {
    const invite = await this.prisma.invite.findUnique({ where: { token: dto.token } });

    if (!invite) throw new BadRequestException('Convite inválido');
    if (invite.used) throw new BadRequestException('Convite já usado');
    if (invite.expiresAt < new Date()) throw new BadRequestException('Convite expirado');

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email: invite.email,
        password: hashedPassword,
        role: invite.role,
        companyId: invite.companyId
      },
      select: { id: true, name: true, email: true, role: true, companyId: true },
    });

    await this.prisma.invite.update({
      where: { id: invite.id },
      data: { used: true },
    });

    return { message: 'Usuário cadastrado com sucesso', userId: user.id };
  }


  async seedAdmin() {
    const senhaAdmin = process.env.ADMIN_PASSWORD
    if (!senhaAdmin) throw new Error('senha não cadastrada nas variaveis')

    const nome_admin = process.env.ADMIN_NAME
    if (!nome_admin) throw new Error('nome não cadastrada nas variaveis')

    const email_admin = process.env.ADMIN_EMAIL
    if (!email_admin) throw new Error('email não cadastrada nas variaveis')

    const passwordHash = await bcrypt.hash(senhaAdmin, 10);

    await this.prisma.user.upsert({
      where: { email: 'admin@system.com' },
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

  async onModuleInit() {
    await this.seedAdmin();
  }

  async forgotPassword(dto: { email: string }) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    

    // 🔸 Retorna OK mesmo que não exista, pra não vazar informação
    if (!user) {
      return { message: 'Email inválido.' };
    }

    // Gera token de recuperação
    const token = randomUUID();
    const expiresAt = new Date(Date.now() + 1 * 60 * 60 * 1000); // 1 hora


    // Armazena no banco (pode ser uma tabela passwordReset)
    await this.prisma.passwordReset.upsert({
      where: { userId: user.id },
      update: { token, expiresAt },
      create: { userId: user.id, token, expiresAt },
    });

    // Monta o link de redefinição (ajuste a URL do front)
    // const link = `http://localhost:3001/api/docs#/Auth/AuthController_resetPassword=${token}`;
    const link = `http://localhost:3000/signinInvite?token=${token}`;
    await this.mailService.sendResetPasswordEmail(user.email, link);

    return { message: 'Se o email existir, o link de recuperação será enviado.' };
  }

  async resetPassword(dto: { token: string; newPassword: string }) {
    const record = await this.prisma.passwordReset.findUnique({
      where: { token: dto.token },
    });

    if (!record) throw new BadRequestException('Token inválido');
    if (record.expiresAt < new Date()) throw new BadRequestException('Token expirado');

    // Atualiza a senha
    const hashedPassword = await bcrypt.hash(dto.newPassword, 10);
    await this.prisma.user.update({
      where: { id: record.userId },
      data: { password: hashedPassword },
    });

    // Invalida o token
    await this.prisma.passwordReset.delete({ where: { id: record.id } });

    return { message: 'Senha redefinida com sucesso' };
  }

}


