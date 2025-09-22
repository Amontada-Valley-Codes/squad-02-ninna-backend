import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaService } from '../prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';
// import { JwtStrategy } from './jwt.strategy';
import { MailService } from 'src/mail/mail.service';


@Module({
  imports: [
    JwtModule.register({
      secret: 'jwt_secret',
      signOptions: {expiresIn: '1d'}
    })
  ],
  providers: [AuthService, PrismaService, MailService ], //JwtStrategy
  controllers: [AuthController]
})
export class AuthModule {}