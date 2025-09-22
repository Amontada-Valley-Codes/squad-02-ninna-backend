import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EmpresaService {
  constructor(private prisma: PrismaService) {}

  create(data: { nome: string; slug: string }) {
    return this.prisma.empresa.create({ data });
  }

  findAll() {
    return this.prisma.empresa.findMany();
  }

  async findOne(id: number) {
    const e = await this.prisma.empresa.findUnique({ where: { id } });
    if (!e) throw new NotFoundException('Empresa não encontrada');
    return e;
  }

  async update(id: number, data: Partial<{ nome: string; slug: string }>) {
    await this.findOne(id);
    return this.prisma.empresa.update({ where: { id }, data });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.empresa.delete({ where: { id } });
  }
}
