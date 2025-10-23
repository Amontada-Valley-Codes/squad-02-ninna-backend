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


  async findAll(page: number, limit: number) {
    const skip = (page - 1) * limit;

    // Busca os dados paginados
    const companies = await this.prisma.company.findMany({
      skip,
      take: limit,
      select: {
        id: true,
        name: true,
        cnpj: true,
        description: true,
        createdAt: true,
        users: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            phone: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' }, // opcional: ordena por data de criação
    });

    // Conta total de registros
    const total = await this.prisma.company.count();

    return {
      data: companies,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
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

    // Verifica se quem chamou é Admin
    const admin = await this.prisma.user.findUnique({ where: { id: adminId } });
    if (!admin || admin.role !== 'ADMIN') {
      throw new ForbiddenException('Somente o Admin global pode criar empresas');
    }

    try {
      const newCompany = await this.prisma.company.create({
        data: {
          name: dto.name,
          cnpj: dto.cnpj,
          description: dto.description,
        },
        omit: {
          createdAt: true,
          updatedAt: true,
        }
      });

      const manager = await this.authService.createInvite({
        email: dto.managerEmail,
        phone: dto.managerPhone,
        role: 'MANAGER',
      }, newCompany.id);

      return { newCompany, manager }

    } catch (error) {
      // Tratamento de erro de chave única do Prisma
      if (error.code === 'P2002') {
        throw new ConflictException(`A empresa com este ${error.meta.target} já existe`);
      }
      // Qualquer outro erro inesperado
      throw new InternalServerErrorException('Erro ao criar empresa');
    }
  }
}
