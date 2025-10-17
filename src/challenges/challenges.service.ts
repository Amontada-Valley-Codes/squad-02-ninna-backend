import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { ChallengeStatus, FunnelStage, Visibility } from "@prisma/client";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateChallengeDto } from "./dto/create-challenge.dto";
import { UpdateChallengeDto } from "./dto/update-challenge.dto";
import { Prisma } from '@prisma/client';
@Injectable()
export class ChallengesService {
  constructor(private prisma: PrismaService) { }

  // =========================
  // CREATE
  // =========================
  async create(dto: CreateChallengeDto, companyId: string, userId: string) {
    const startDate = new Date(dto.startDate + 'T00:00:00Z');
    const endDate = new Date(dto.endDate + 'T23:59:59Z');

    return this.prisma.challenge.create({
      data: {
        name: dto.name,
        theme: dto.theme,
        description: dto.description,
        startDate,
        endDate,
        visibility: dto.visibility ?? Visibility.INTERNAL,
        companyId,
        userId,
      },
    });
  }

  // =========================
  // INTERNAL CHALLENGES
  // =========================
  async findAllInternal(companyId: string) {
    return this.prisma.challenge.findMany({
      where: {
        OR: [
          { visibility: Visibility.PUBLIC },
          { visibility: Visibility.INTERNAL, companyId },
        ],
      },
      orderBy: { name: 'asc' },
    });
  }

  async allStatusInternal(
    status?: ChallengeStatus,
    funnelStage?: FunnelStage,
    companyId?: string,
  ) {
    const orFilters: any[] = [
      { visibility: Visibility.PUBLIC },
      { visibility: Visibility.INTERNAL, companyId },
    ];

    // aplica status e funnelStage em cada condição
    if (status) {
      orFilters.forEach(f => (f.status = status));
    }
    if (funnelStage) {
      orFilters.forEach(f => (f.funnelStage = funnelStage));
    }

    return this.prisma.challenge.findMany({ where: { OR: orFilters }, orderBy: { name: 'asc' } });
  }


  async findOneInternal(id: string, companyId: string) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (challenge.visibility === Visibility.INTERNAL && challenge.companyId !== companyId) {
      throw new ForbiddenException('Você não tem permissão para ver este desafio interno.');
    }

    return challenge;
  }

  async updateInternal(id: string, data: UpdateChallengeDto, companyId: string) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (challenge.companyId !== companyId) {
      throw new ForbiddenException('Você não pode editar desafios de outra empresa.');
    }

    const payload: any = { ...data };
    if (payload.startDate) payload.startDate = new Date(payload.startDate + 'T00:00:00Z');
    if (payload.endDate) payload.endDate = new Date(payload.endDate + 'T23:59:59Z');

    return this.prisma.challenge.update({ where: { id }, data: payload });
  }

  async removeInternal(id: string, companyId: string) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (challenge.companyId !== companyId) {
      throw new ForbiddenException('Você não pode excluir desafios de outra empresa.');
    }

    return this.prisma.challenge.delete({ where: { id } });
  }

  async updateStatusInternal(
    id: string,
    funnelStage: FunnelStage,
    companyId: string,
  ) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (companyId && challenge.companyId !== companyId) {
      throw new ForbiddenException('Você não pode alterar o status de desafios de outra empresa.');
    }

    if(challenge.status !== 'ACTIVE') throw new ForbiddenException('Apenas desafios ativos podem ser atualizados.');

    return this.prisma.challenge.update({
      where: {id},
      data: {funnelStage: funnelStage}
    });
  }

  // =========================
  // PUBLIC CHALLENGES
  // =========================
  async findAllPublic() {
    return this.prisma.challenge.findMany({
      where: { visibility: Visibility.PUBLIC },
      orderBy: { name: 'asc' },
    });
  }

  async findOnePublic(id: string) {
    const challenge = await this.prisma.challenge.findFirst({
      where: { id, visibility: Visibility.PUBLIC },
    });
    if (!challenge) throw new NotFoundException('Desafio público não encontrado!');
    return challenge;
  }

  // =========================
  // PAGINATION
  // =========================
  async findAllInternalPagination(companyId: string, page: number, limit: number) {
    const skip = (page - 1) * limit;
    const challenges = await this.prisma.challenge.findMany({
      where: {
        OR: [
          { visibility: 'PUBLIC' },
          { visibility: 'INTERNAL', companyId },
        ],
      },
      skip,
      take: limit,
      orderBy: { name: 'asc' },
    });

    const total = await this.prisma.challenge.count({
      where: {
        OR: [
          { visibility: 'PUBLIC' },
          { visibility: 'INTERNAL', companyId },
        ],
      },
    });

    return { data: challenges, total, page, limit };
  }

  async findAllPublicPagination(page: number, limit: number) {
    const skip = (page - 1) * limit;

    const challenges = await this.prisma.challenge.findMany({
      where: { visibility: 'PUBLIC' },
      skip,
      take: limit,
      orderBy: { name: 'asc' },
    });

    const total = await this.prisma.challenge.count({
      where: { visibility: 'PUBLIC' },
    });

    return { data: challenges, total, page, limit };
  }

async findChallenges(companyId: string, visibility?: 'INTERNAL' | 'PUBLIC' | 'ALL') {
  const visibilityFilter = visibility && visibility !== 'ALL' ? visibility : undefined;

  const challenges = await this.prisma.challenge.findMany({
    where: {
      companyId,
      ...(visibilityFilter ? { visibility: visibilityFilter } : {}),
    },
    include: {
      company: { select: { name: true } },
    },
    orderBy: {
      startDate: 'desc',
    },
  });

  return challenges.map(ch => ({
    ...ch,
    companyName: ch.company?.name || null,
    company: undefined,
  }));
}

async findAllPublicChallenges() {
    return this.prisma.challenge.findMany({
      where: { visibility: Visibility.PUBLIC },
      orderBy: { createdAt: 'desc' },
    });
  }

async findPublicChallengesByName(name?: string) {
  const trimmedName = name?.trim();

  if (!trimmedName || trimmedName.length < 5) {
    // Se não tiver pelo menos 5 letras, retorna vazio ou lança erro
    return [];
    // ou: throw new BadRequestException('Informe pelo menos 5 letras do nome do desafio');
  }

  const challenges = await this.prisma.challenge.findMany({
    where: {
      visibility: 'PUBLIC',
      name: {
        contains: trimmedName, // busca parcial
        mode: Prisma.QueryMode.insensitive, // case-insensitive
      },
    },
    include: {
      company: { select: { name: true } },
    },
    orderBy: {
      startDate: 'desc',
    },
  });

  return challenges.map(ch => ({
    ...ch,
    companyName: ch.company?.name || null,
    company: undefined,
  }));
}

async findInternalChallengesByName(companyId: string, name?: string) {
  const trimmedName = name?.trim();

  if (!trimmedName || trimmedName.length < 5) {
    // Se o nome não tiver pelo menos 5 letras, retorna vazio ou lança erro
    return [];
    // ou: throw new BadRequestException('Informe pelo menos 5 letras do nome do desafio');
  }

  const challenges = await this.prisma.challenge.findMany({
    where: {
      companyId,
      visibility: 'INTERNAL',
      name: {
        contains: trimmedName, // busca parcial
        mode: Prisma.QueryMode.insensitive, // case-insensitive
      },
    },
    include: {
      company: { select: { name: true } },
    },
    orderBy: {
      startDate: 'desc',
    },
  });

  return challenges.map(ch => ({
    ...ch,
    companyName: ch.company?.name || null,
    company: undefined,
  }));
}


}