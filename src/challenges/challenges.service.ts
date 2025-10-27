import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { ChallengeStatus, FunnelStage, Visibility } from "@prisma/client";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateChallengeDto } from "./dto/create-challenge.dto";
import { UpdateChallengeDto } from "./dto/update-challenge.dto";
import { Prisma } from '@prisma/client';

@Injectable()
export class ChallengesService {
  constructor(private prisma: PrismaService) { }

  /**
   * Cria um novo desafio para uma empresa.
   *
   * @param dto Dados do desafio
   * @param companyId ID da empresa que está criando o desafio
   * @param userId ID do usuário que está criando o desafio
   * @returns O desafio criado
   */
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
        companyId,
        userId,
      },
    });
  }

  /**
   * Retorna todos os desafios internos e públicos de uma empresa.
   *
   * @param companyId ID da empresa
   * @returns Lista de desafios (PUBLIC + INTERNAL)
   */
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

  /**
   * Lista desafios filtrando por status ou etapa do funil.
   *
   * @param status Status do desafio (opcional)
   * @param funnelStage Etapa do funil (opcional)
   * @param companyId ID da empresa
   * @returns Lista de desafios filtrados
   */
  async allStatusInternal(
    status?: ChallengeStatus,
    funnelStage?: FunnelStage,
    companyId?: string,
  ) {
    const orFilters: any[] = [
      { visibility: Visibility.PUBLIC },
      { visibility: Visibility.INTERNAL, companyId },
    ];

    if (status) {
      orFilters.forEach(f => (f.status = status));
    }
    if (funnelStage) {
      orFilters.forEach(f => (f.funnelStage = funnelStage));
    }

    return this.prisma.challenge.findMany({ where: { OR: orFilters }, orderBy: { name: 'asc' } });
  }

  /**
   * Obtém um desafio interno pelo ID, verificando permissões.
   *
   * @param id ID do desafio
   * @param companyId ID da empresa
   * @returns Desafio encontrado
   * @throws NotFoundException | ForbiddenException
   */
  async findOneInternal(id: string, companyId: string) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (challenge.visibility === Visibility.INTERNAL && challenge.companyId !== companyId) {
      throw new ForbiddenException('Você não tem permissão para ver este desafio interno.');
    }

    return challenge;
  }

  /**
   * Atualiza um desafio interno da empresa.
   *
   * @param id ID do desafio
   * @param data Campos para atualizar
   * @param companyId ID da empresa
   * @returns Desafio atualizado
   * @throws NotFoundException | ForbiddenException
   */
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

  /**
   * Remove um desafio interno da empresa.
   *
   * @param id ID do desafio
   * @param companyId ID da empresa
   * @returns Desafio removido
   * @throws NotFoundException | ForbiddenException
   */
  async removeInternal(id: string, companyId: string) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (challenge.companyId !== companyId) {
      throw new ForbiddenException('Você não pode excluir desafios de outra empresa.');
    }

    return this.prisma.challenge.delete({ where: { id } });
  }

  /**
   * Atualiza a etapa do funil de um desafio interno.
   *
   * @param id ID do desafio
   * @param funnelStage Nova etapa do funil
   * @param companyId ID da empresa
   * @returns Desafio atualizado
   * @throws NotFoundException | ForbiddenException
   */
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

    if (challenge.status !== 'ACTIVE') throw new ForbiddenException('Apenas desafios ativos podem ser atualizados.');

    return this.prisma.challenge.update({
      where: { id },
      data: { funnelStage: funnelStage }
    });
  }

  /**
   * Lista todos os desafios públicos.
   *
   * @returns Lista de desafios públicos
   */
  async findAllPublic() {
    return this.prisma.challenge.findMany({
      where: { visibility: Visibility.PUBLIC },
      orderBy: { name: 'asc' },
    });
  }

  /**
   * Obtém um desafio público pelo ID.
   *
   * @param id ID do desafio
   * @returns Desafio público
   * @throws NotFoundException
   */
  async findOnePublic(id: string) {
    const challenge = await this.prisma.challenge.findFirst({
      where: { id, visibility: Visibility.PUBLIC },
    });
    if (!challenge) throw new NotFoundException('Desafio público não encontrado!');
    return challenge;
  }

  /**
   * Retorna desafios internos paginados.
   *
   * @param companyId ID da empresa
   * @param page Número da página
   * @param limit Itens por página
   * @returns Paginação de desafios internos
   */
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

  /**
   * Retorna desafios públicos paginados.
   *
   * @param page Número da página
   * @param limit Itens por página
   * @returns Paginação de desafios públicos
   */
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

  /**
   * Lista desafios de uma empresa filtrando por visibilidade.
   *
   * @param companyId ID da empresa
   * @param visibility Filtro de visibilidade ('INTERNAL' | 'PUBLIC' | 'ALL')
   * @returns Lista de desafios
   */
 // Service
async findChallenges(
  companyId: string,
  visibility?: 'INTERNAL' | 'PUBLIC' | 'ALL',
  page = 1,
  pageSize = 10,
) {
  const visibilityFilter = visibility && visibility !== 'ALL' ? visibility : undefined;
  const skip = (page - 1) * pageSize;

  const [total, challenges] = await Promise.all([
    this.prisma.challenge.count({
      where: {
        companyId,
        ...(visibilityFilter ? { visibility: visibilityFilter } : {}),
      },
    }),
    this.prisma.challenge.findMany({
      where: {
        companyId,
        ...(visibilityFilter ? { visibility: visibilityFilter } : {}),
      },
      include: {
        company: { select: { name: true } },
      },
      orderBy: { startDate: 'desc' },
      skip,
      take: pageSize,
    }),
  ]);

  const mapped = challenges.map(ch => ({
    ...ch,
    companyName: ch.company?.name || null,
    company: undefined,
  }));

  return { data: mapped, total };
}



/**
 * Lista todos os desafios públicos com paginação, ordenados por criação.
 *
 * @param page Número da página (padrão: 1)
 * @param limit Quantidade de itens por página (padrão: 10)
 * @returns Objeto contendo: data (lista de desafios), total (total de registros), page e limit
 */
// async findAllPublicChallengesPagination(page, limit) {
//   const skip = (page - 1) * limit;

//   const challenges = await this.prisma.challenge.findMany({
//     where: { visibility: Visibility.PUBLIC },
//     orderBy: { createdAt: 'desc' },
//     skip,
//     take: limit,
//   });

//   const total = await this.prisma.challenge.count({
//     where: { visibility: Visibility.PUBLIC },
//   });

//   return { data: challenges, total, page, limit };
// }


  /**
   * Busca desafios públicos por nome (mínimo 5 letras).
   *
   * @param name Nome do desafio (opcional)
   * @returns Lista de desafios públicos filtrados
   */
  async findPublicChallengesByName(name?: string) {
    const trimmedName = name?.trim();

    if (!trimmedName || trimmedName.length < 5) return [];

    const challenges = await this.prisma.challenge.findMany({
      where: {
        visibility: 'PUBLIC',
        name: {
          contains: trimmedName,
          mode: Prisma.QueryMode.insensitive,
        },
      },
      include: { company: { select: { name: true } } },
      orderBy: { startDate: 'desc' },
    });

    return challenges.map(ch => ({
      ...ch,
      companyName: ch.company?.name || null,
      company: undefined,
    }));
  }

  /**
   * Busca desafios internos de uma empresa por nome (mínimo 4 letras).
   *
   * @param companyId ID da empresa
   * @param name Nome do desafio (opcional)
   * @returns Lista de desafios internos filtrados
   */
  async findInternalChallengesByName(companyId: string, name?: string) {
    const trimmedName = name?.trim();

    if (!trimmedName || trimmedName.length <= 3) return [];

    const challenges = await this.prisma.challenge.findMany({
      where: {
        companyId,
        visibility: 'INTERNAL',
        name: {
          contains: trimmedName,
          mode: Prisma.QueryMode.insensitive,
        },
      },
      include: { company: { select: { name: true } } },
      orderBy: { startDate: 'desc' },
    });

    return challenges.map(ch => ({
      ...ch,
      companyName: ch.company?.name || null,
      company: undefined,
    }));
  }

  async getChallengesByFunnel({ page = 1, limit = 10 }: { page?: number; limit?: number }) {
  const skip = (page - 1) * limit;

  // Contagem total sem paginação (para informar total de etapas)
  const totalStages = await this.prisma.challenge.groupBy({
    by: ['funnelStage'],
    _count: { id: true },
  });

  // Contagem paginada
  const challenges = await this.prisma.challenge.groupBy({
    by: ['funnelStage'],
    _count: { id: true },
    orderBy: { _count: { id: 'desc' } },
    skip,
    take: limit,
  });

  // Retorno estruturado
  return {
    page,
    limit,
    total: totalStages.length,
    data: challenges.map(item => ({
      stage: item.funnelStage,
      total: item._count.id,
    })),
  };
 }
}
