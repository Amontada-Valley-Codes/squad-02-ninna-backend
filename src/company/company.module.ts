import { Module } from '@nestjs/common';
import { EmpresaService } from './company.service';
import { EmpresaController } from './company.controller';
import { PrismaService } from '../prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
  controllers: [EmpresaController],
  providers: [
    EmpresaService,
    PrismaService,
  ],
  imports: [JwtModule]
})
export class EmpresasModule { }
