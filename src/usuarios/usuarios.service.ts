import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

type UsuarioEmpresa = {
  id: number;
  nome: string;
  email: string;
  role: string;
  empresaId: number;
};

@Injectable()
export class UsuariosService {
  constructor(private prisma: PrismaService) {}

  async create(
    data: { nome: string; email: string; senha: string; role?: string; empresaId: number }
  ): Promise<{ id: number; nome: string; email: string; role: string; empresaId: number; createdAt: Date }> {
    const empresa = await this.prisma.empresa.findUnique({ where: { id: data.empresaId } });
    if (!empresa) throw new NotFoundException('Empresa não encontrada');

    const senhaHash = await bcrypt.hash(data.senha, 10);
    const usuario = await this.prisma.usuario.create({
      data: {
        nome: data.nome,
        email: data.email,
        senhaHash,
        role: data.role ? (data.role as any as import('../../node_modules/.prisma/client').$Enums.UserRole) : 'COMUM' as import('../../node_modules/.prisma/client').$Enums.UserRole,
        empresaId: data.empresaId,
      },
      select: { id: true, nome: true, email: true, role: true, empresaId: true, createdAt: true }
    });

    return usuario;
  }

  async findByEmpresa(empresaId: number): Promise<UsuarioEmpresa[]> {
    return this.prisma.usuario.findMany({
      where: { empresaId },
      select: { id: true, nome: true, email: true, role: true, empresaId: true }
    });
  }

  async findOne(id: number): Promise<{ id: number; nome: string; email: string; role: string; empresaId: number; createdAt: Date } | null> {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id },
      select: { id: true, nome: true, email: true, role: true, empresaId: true, createdAt: true }
    });
    if (!usuario) throw new NotFoundException('Usuário não encontrado');
    return usuario;
  }
}

