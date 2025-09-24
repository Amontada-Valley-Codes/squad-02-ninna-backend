import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { CreateCompanyAndManagerDto } from './dto/create-company_and_manager.dto';

@Injectable()
export class EmpresaService {
  constructor(private prisma: PrismaService) { }

  async create(data) {
    const foundCNPJ = await this.prisma.company.findUnique({
      where: { cnpj: data.cnpj },
    });

    if (!foundCNPJ) {
      return this.prisma.company.create({ data });
    } else {
      throw new ConflictException('Empresa já cadastrada');
    }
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

  async createCompanyWithManager(adminId, dto: CreateCompanyAndManagerDto) {
    // console.log(dto);
    
    // Verifica se quem chamou é Admin
    const admin = await this.prisma.user.findUnique({ where: { id: adminId } });
    if (!admin || admin.role !== 'Admin') {
      throw new ForbiddenException('Somente o Admin global pode criar empresas');
    }
    // console.log(dto.managerPassword);
    
    const passwordHash = await bcrypt.hash(dto.managerPassword, 10);

    return this.prisma.company.create({
      data: {
        name: dto.name,
        cnpj: dto.cnpj,
        description: dto.description,
        users: {
          create: {
            name: dto.managerName,
            email: dto.managerEmail,
            password: passwordHash,
            role: 'Manager',
          },
        },
      },
      include: { users: true },
    });
  }
}
