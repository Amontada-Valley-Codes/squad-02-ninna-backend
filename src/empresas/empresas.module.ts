import { Module } from '@nestjs/common';
import { EmpresaService } from './empresas.service';
import { EmpresaController } from './empresas.controller';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { RolesGuard } from '../auth/roles.guard';
import { APP_GUARD } from '@nestjs/core';

@Module({
  controllers: [EmpresaController],
  providers: [
    EmpresaService,
    PrismaService,
    // se quiser aplicar RolesGuard globalmente dentro do módulo:
    { provide: APP_GUARD, useClass: RolesGuard }
  ],
})
export class EmpresasModule {}
