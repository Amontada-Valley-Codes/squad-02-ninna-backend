import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EmpresaService {
  constructor(private prisma: PrismaService) {}

  create(data) {
    return this.prisma.company.create({ data });
  }

  findAll() {
    return this.prisma.company.findMany();
  }

  async findOne(id) {
    const e = await this.prisma.company.findUnique({ where: { id } });
    if (!e) throw new NotFoundException('Empresa não encontrada');
    return e;
  }

  async update(id, data) {
    await this.findOne(id);
    return this.prisma.company.update({ where: { id }, data });
  }

  async remove(id) {
    await this.findOne(id);
    return this.prisma.company.delete({ where: { id } });
  }
}
