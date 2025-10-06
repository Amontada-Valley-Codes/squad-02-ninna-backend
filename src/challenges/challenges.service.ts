import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { Visibility, FunnelStage } from '@prisma/client';

@Injectable()
export class ChallengesService {
  constructor(private prisma: PrismaService) { }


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


  async AllStatusInternal(status: FunnelStage, companyId: string) {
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

    if (challenge.visibility === Visibility.INTERNAL && challenge.companyId !== companyId) {
      throw new ForbiddenException('Você não tem permissão para ver este desafio interno.');
    }

    return challenge;
  }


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


  async updateInternal(id: string, data: Partial<CreateChallengeDto>, companyId: string) {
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


  async updateStatusInternal(id: string, status: FunnelStage, companyId: string) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (challenge.companyId !== companyId) {
      throw new ForbiddenException('Você não pode alterar o status de desafios de outra empresa.');
    }

    return this.prisma.challenge.update({ where: { id }, data: { status } });
  }

  async findAllInternalPagination(companyId: string, page, limit) {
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

  async findAllPublicPagination(page, limit) {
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
