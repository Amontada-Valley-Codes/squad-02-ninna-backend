import { ConflictException, ForbiddenException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { CreateStartupDto } from './dto/create-startup.dto';
import { UpdateStartupDto } from './dto/update-startup.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as fs from 'fs';
import * as path from 'path';
import { Segment, Technology, StartupStage } from '@prisma/client';
import { CreateStartupAndUserDto } from './dto/create-startup-and-user.dto';
import { AuthService } from 'src/auth/auth.service';

@Injectable()
export class StartupService {
  private readonly logger = new Logger(StartupService.name);

  constructor(
    private authService: AuthService,
    private prisma: PrismaService
  ) { }

  // Criar nova startup
  async create(createStartup: CreateStartupDto) {
    const startupFound = await this.prisma.startup.findUnique({
      where: { cnpj: createStartup.cnpj },
    });

    if (startupFound)
      throw new ConflictException('CNPJ já vinculado a uma startup!');

    const newStartup = await this.prisma.startup.create({
      data: {
        ...createStartup,

      },
    });

    return newStartup;
  }

  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    // Busca os dados paginados
    const startups = await this.prisma.startup.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' }, // opcional
    });

    // Conta o total de registros
    const total = await this.prisma.startup.count();

    return {
      data: startups,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }


  async findOne(id: string) {
    const startup = await this.prisma.startup.findUnique({ where: { id } });
    if (!startup) {
      throw new NotFoundException('Startup não encontrada');
    }
    return startup;
  }

  // Filtrar por segmento
  async segmentFilter(segment) {
    return this.prisma.startup.findMany({
      where: { segment: { has: segment } }, // como é array no Prisma
    });
  }

  // Filtrar por tecnologias (ao menos uma)
  async technologyFilter(tech: Technology[]) {
    return this.prisma.startup.findMany({
      where: { technologies: { hasSome: tech } },
    });
  }


  // Atualizar startup
  async update(id: string, updateStartup: UpdateStartupDto) {
    const startupFound = await this.prisma.startup.findUnique({ where: { id } });
    if (!startupFound) throw new NotFoundException('ID não localizado!');

    return this.prisma.startup.update({
      where: { id },
      data: {
        ...updateStartup,
        segment: updateStartup.segment as Segment[],
        technologies: updateStartup.technologies as Technology[],
        problems: updateStartup.problems,
        stage: updateStartup.stage as StartupStage,
      },
    });
  }

  // Remover startup
  async remove(id: string) {
    const startupFound = await this.prisma.startup.findUnique({ where: { id } });
    if (!startupFound) throw new NotFoundException('ID não localizado!');

    return this.prisma.startup.delete({ where: { id } });
  }


  async createStartupWithUser(userId, dto: CreateStartupAndUserDto) {
    // Verifica se o usuário é ADMIN global
    const admin = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!admin || admin.role !== 'ADMIN') {
      throw new ForbiddenException('Somente o Admin global pode criar startups');
    }

    try {
      // Cria a startup
      const newStartup = await this.prisma.startup.create({
        data: {
          name: dto.name,
          cnpj: dto.cnpj,
          segment: dto.segment,
          technologies: dto.technologies,
          problems: dto.problems,
          stage: dto.stage,
          location: dto.location,
          founders: dto.founders,
          pitch: dto.pitch,
          links: dto.links,
        },
      });


      const usaerStartup = await this.authService.createInvite({
        email: dto.userEmail,
        phone: dto.userPhone,
        role: 'STARTUP',
      }, undefined, newStartup.id);

      return { newStartup, usaerStartup }

    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException(`Já existe um registro com este ${error.meta.target}`);
      }
      throw new InternalServerErrorException(error, 'Erro ao criar startup e usuário');
    }
  }


  // Popular base com JSON
  async seedStartups() {
    const filePath = path.join(process.cwd(), 'src', 'startup', 'seeds', 'startups.json');
    const data = fs.readFileSync(filePath, 'utf-8');
    const startups: CreateStartupDto[] = JSON.parse(data);

    for (const startup of startups) {
      await this.prisma.startup.upsert({
        where: { cnpj: startup.cnpj },
        update: {
          ...startup,
        },
        create: {
          ...startup,
        },
      });
    }

    this.logger.log(`${startups.length} startups criadas com sucesso! ✅`);
  }

  async onModuleInit() {
    await this.seedStartups();
  }
}
