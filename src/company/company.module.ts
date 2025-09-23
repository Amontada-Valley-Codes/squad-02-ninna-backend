import { Module } from '@nestjs/common';
import { EmpresaService } from './company.service';
import { EmpresaController } from './company.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [EmpresaController],
  providers: [
    EmpresaService,
    PrismaService,
  ],
})
export class EmpresasModule { }
