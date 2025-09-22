import { Module } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuarioController } from './usuarios.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [UsuarioController],
  providers: [UsuariosService, PrismaService],
})
export class UsuariosModule {}
