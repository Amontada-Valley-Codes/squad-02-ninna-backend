import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/resgister.dto';
import { TypeUsers } from '@prisma/client';
import { RegisterInviteDto } from './dto/invite-register.dto';
import { randomUUID } from 'crypto';
import { InviteDto } from './dto/inivite.dto';
import { MailService } from 'src/mail/mail.service';

@Injectable()
export class AuthService {
  constructor(private jwt: JwtService, private prisma: PrismaService, private mailService: MailService) { }

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Credenciais inválidas');
    if (!user.password) throw new UnauthorizedException(
      "Usuario não possui senha definida "
    );

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new UnauthorizedException('Credenciais inválidas');

    return user;
  }

  async login(dto: LoginDto) {
    const user = await this.validateUser(dto.email, dto.password);
    const payload = { sub: user.id, email: user.email };
    return { access_token: this.jwt.sign(payload) };
  }

  async register(dto: RegisterDto) {
    const userExists = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (userExists) throw new ConflictException('Email já está em uso');

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    return this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        password: hashedPassword,
        typeUser: dto.typeUser,
      },
      select: { id: true, name: true, email: true, typeUser: true },
    });
  }

  async createInvite(dto: InviteDto) {
    const token = randomUUID();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    const invite = await this.prisma.invite.create({
      data: {
        email: dto.email,
        role: dto.role,
        token,
        expiresAt,
      },
    });

    const link = `http://localhost:3001/api/docs#/auth/AuthController_registerInvite=${token}`;
    await this.mailService.sendInviteEmail(dto.email, link);

    return { message: 'Convite enviado com sucesso' };
  }

  async registerViaInvite(dto: RegisterInviteDto) {
    const invite = await this.prisma.invite.findUnique({ where: { token: dto.token } });

    if (!invite) throw new BadRequestException('Convite inválido');
    if (invite.used) throw new BadRequestException('Convite já usado');
    if (invite.expiresAt < new Date()) throw new BadRequestException('Convite expirado');

    const registerDto: RegisterDto = {
      name: dto.name,
      email: invite.email,
      password: dto.password,
      typeUser: invite.role,
    };

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        name: registerDto.name,
        email: registerDto.email,
        password: hashedPassword,
        typeUser: registerDto.typeUser,
      },
    });

    await this.prisma.invite.update({
      where: { id: invite.id },
      data: { used: true },
    });

    return { message: 'Usuário cadastrado com sucesso', userId: user.id };
  }
}
