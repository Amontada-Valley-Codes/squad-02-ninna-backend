import { Module } from '@nestjs/common';
import { EmpresaService } from './company.service';
import { EmpresaController } from './company.controller';
import { PrismaService } from '../prisma/prisma.service';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { AuthService } from 'src/auth/auth.service';
import { MailService } from 'src/mail/mail.service';
import { MailModule } from 'src/mail/mail.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  controllers: [EmpresaController],
  providers: [
    EmpresaService,
    PrismaService,
    JwtService,
  ],
  imports: [JwtModule, MailModule, AuthModule]
})
export class EmpresasModule { }
