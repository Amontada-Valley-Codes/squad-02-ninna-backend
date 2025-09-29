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
  constructor(private prisma: PrismaService) {}

  // 🟢 Criar desafio
  async create(dto: CreateChallengeDto, companyId: string, userId: string) {
    const startDate = new Date(dto.startDate + 'T00:00:00Z');
    const endDate = new Date(dto.endDate + 'T23:59:59Z');

    return await this.prisma.challenge.create({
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

  // 🔵 Listar todos (respeitando visibilidade)
  async findAll(user: any) {
    return await this.prisma.challenge.findMany({
      where: {
        OR: [
          { visibility: Visibility.PUBLIC },
          {
            AND: [
              { visibility: Visibility.INTERNAL },
              { companyId: user?.companyId },
            ],
          },
        ],
      },
      orderBy: { name: 'asc' },
      include: { comments: true, votes: true },
    });
  }

  // 🟡 Filtrar por status (respeitando visibilidade)
  async AllStatus(status?: FunnelStage, user?: any) {
    const where: any = {
      OR: [
        { visibility: Visibility.PUBLIC },
        {
          AND: [
            { visibility: Visibility.INTERNAL },
            { companyId: user?.companyId },
          ],
        },
      ],
    };
    if (status) where.status = status;

    return await this.prisma.challenge.findMany({
      where,
      orderBy: { name: 'asc' },
    });
  }

  // 🟣 Buscar por ID
  async findOne(id: string, user?: any) {
    const challenge = await this.prisma.challenge.findUnique({
      where: { id },
      include: { comments: true, votes: true },
    });

    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (
      challenge.visibility === Visibility.INTERNAL &&
      challenge.companyId !== user?.companyId
    ) {
      throw new ForbiddenException(
        'Você não tem permissão para ver este desafio interno.',
      );
    }

    return challenge;
  }

  // 🧩 Atualizar desafio (somente mesma empresa)
  async update(id: string, data: Partial<CreateChallengeDto>, user: any) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (challenge.companyId !== user.companyId)
      throw new ForbiddenException(
        'Você não pode editar desafios de outra empresa.',
      );

    const payload: any = { ...data };
    if (payload.startDate)
      payload.startDate = new Date(payload.startDate + 'T00:00:00Z');
    if (payload.endDate)
      payload.endDate = new Date(payload.endDate + 'T23:59:59Z');

    return await this.prisma.challenge.update({ where: { id }, data: payload });
  }

  // 🔴 Remover desafio (somente MANAGER da mesma empresa)
  async remove(id: string, user: any) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (challenge.companyId !== user.companyId)
      throw new ForbiddenException(
        'Você não pode excluir desafios de outra empresa.',
      );

    return this.prisma.challenge.delete({ where: { id } });
  }

  // ⚙️ Atualizar status (funil)
  async updateStatus(id: string, status: FunnelStage, user: any) {
    const challenge = await this.prisma.challenge.findUnique({ where: { id } });
    if (!challenge) throw new NotFoundException('Desafio não encontrado!');

    if (challenge.companyId !== user.companyId)
      throw new ForbiddenException(
        'Você não pode alterar o status de desafios de outra empresa.',
      );

    return await this.prisma.challenge.update({
      where: { id },
      data: { status },
    });
  }
}
