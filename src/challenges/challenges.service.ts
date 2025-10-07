import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { FunnelStage, Visibility } from "@prisma/client";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateChallengeDto } from "./dto/create-challenge.dto";

@Injectable()
export class ChallengesService {
  constructor(private prisma: PrismaService) { }

  // =========================
  // CREATE
  // =========================
  async create(dto: CreateChallengeDto, companyId: string, userId: string) {
    // 💡 Sugestão: Validação do DTO pode ser feita antes da criação (ex: datas consistentes)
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
    // 💡 Sugestão: Poderia extrair o filtro OR em um método privado para evitar repetição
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

  async AllStatusInternal(status: FunnelStage, companyId: string) {
    // 💡 Sugestão: Nome de método poderia ser camelCase: allStatusInternal
    const where: any = {
      OR: [
        { visibility: Visibility.PUBLIC },
        { visibility: Visibility.INTERNAL, companyId },
      ],
    };
    if (status) where.status = status;

    return this.prisma.challenge.findMany({ where, orderBy: { name: 'asc' } });
  }

  async findOneInternal(id: string, companyId: string) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    // 💡 Sugestão: Repetição de verificação de acesso pode virar um método privado
    if (challenge.visibility === Visibility.INTERNAL && challenge.companyId !== companyId) {
      throw new ForbiddenException('Você não tem permissão para ver este desafio interno.');
    }

    return challenge;
  }

  async updateInternal(id: string, data: Partial<CreateChallengeDto>, companyId: string) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (challenge.companyId !== companyId) {
      throw new ForbiddenException('Você não pode editar desafios de outra empresa.');
    }

    const payload: any = { ...data };
    // 💡 Sugestão: Validação de datas poderia ser centralizada, para evitar repetição em update e create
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

  async updateStatusInternal(id: string, status: FunnelStage, companyId: string) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (challenge.companyId !== companyId) {
      throw new ForbiddenException('Você não pode alterar o status de desafios de outra empresa.');
    }

    return this.prisma.challenge.update({ where: { id }, data: { status } });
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

    // 💡 Sugestão: Repetição de filtro OR -> criar método privado getInternalFilter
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
}
