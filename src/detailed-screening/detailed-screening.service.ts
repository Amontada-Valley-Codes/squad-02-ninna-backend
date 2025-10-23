import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDetailedScreeningDto } from './dto/create-detailed-screening.dto';

@Injectable()
export class DetailedScreeningService {
  constructor(private prisma: PrismaService) { }

  async create(dto: CreateDetailedScreeningDto) {
    // Verifica se o Challenge já possui uma avaliação detalhada
    const existing = await this.prisma.detailedScreening.findUnique({
      where: { challengeId: dto.challengeId },
    });

    if (existing) {
      throw new ConflictException('Este desafio já possui uma avaliação detalhada.');
    }

    // Calcula o score automaticamente (média das notas)
    const totalNotas =
      dto.innovationNote +
      dto.feasibilityNote +
      dto.potentialNote +
      dto.impactNote +
      dto.profitabilityNote +
      dto.implementationNote +
      dto.scalabilityNote +
      dto.differentiationNote +
      dto.sustainabilityNote +
      dto.strategicNote;

    const score = Math.round(totalNotas / 10);

    // Cria o registro no banco
    return this.prisma.detailedScreening.create({
      data: {
        ...dto,
        score,
      },
    });
  }

  async findAll() {
    return this.prisma.detailedScreening.findMany({
      include: { challenge: true },
    });
  }

  async findByChallengeId(challengeId: string) {
    const detailedScreening = await this.prisma.detailedScreening.findUnique({
      where: { challengeId },
      include: { challenge: true },
    });

    if (!detailedScreening) {
      throw new NotFoundException('Avaliação detalhada não encontrada para este desafio.');
    }

    return detailedScreening;
  }

  async update(challengeId: string, dto: CreateDetailedScreeningDto) {
    // Verifica se existe
    const existing = await this.prisma.detailedScreening.findUnique({
      where: { challengeId },
    });

    if (!existing) {
      throw new NotFoundException('Avaliação detalhada não encontrada.');
    }

    // Recalcula o score
    const totalNotas =
      dto.innovationNote +
      dto.feasibilityNote +
      dto.potentialNote +
      dto.impactNote +
      dto.profitabilityNote +
      dto.implementationNote +
      dto.scalabilityNote +
      dto.differentiationNote +
      dto.sustainabilityNote +
      dto.strategicNote;

    const score = Math.round(totalNotas / 10);

    // Atualiza o registro
    return this.prisma.detailedScreening.update({
      where: { challengeId },
      data: {
        ...dto,
        score,
      },
    });
  }

  async delete(challengeId: string) {
    const exists = await this.prisma.detailedScreening.findUnique({
      where: { challengeId },
    });

    if (!exists) {
      throw new NotFoundException('Avaliação detalhada não encontrada.');
    }

    return this.prisma.detailedScreening.delete({
      where: { challengeId },
    });
  }
}
