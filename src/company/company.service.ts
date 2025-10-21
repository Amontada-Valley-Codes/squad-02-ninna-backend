import { ConflictException, ForbiddenException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { CreateCompanyAndManagerDto } from './dto/create-company_and_manager.dto';
import { AuthService } from 'src/auth/auth.service';

@Injectable()
export class EmpresaService {
  constructor(
    private prisma: PrismaService,
    private authService: AuthService,
  ) { }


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

  async createCompanyWithManager(adminId, dto: CreateCompanyAndManagerDto) {
  const admin = await this.prisma.user.findUnique({ where: { id: adminId } });
  if (!admin || admin.role !== 'ADMIN') {
    throw new ForbiddenException('Somente o Admin global pode criar empresas');
  }

  try {
    const result = await this.prisma.$transaction(async (tx) => {
      // Cria a empresa
      const newCompany = await tx.company.create({
        data: {
          name: dto.name,
          cnpj: dto.cnpj,
          description: dto.description,
        },
      });

      // Cria o gerente e envia convite (se falhar, o Prisma reverte tudo)
      const manager = await this.authService.createInvite(
        { email: dto.managerEmail, role: 'MANAGER' },
        newCompany.id,
      );

      return { newCompany, manager };
    });

    return result;

  } catch (error) {
    if (error.code === 'P2002') {
      throw new ConflictException(`A empresa com este ${error.meta.target} já existe`);
    }
    throw new InternalServerErrorException('Erro ao criar empresa e gerente');
  }
}

}
