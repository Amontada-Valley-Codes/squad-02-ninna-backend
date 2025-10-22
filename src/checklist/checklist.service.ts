import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateChecklistDto } from './dto/create-checklist.dto';
import { UpdateChecklistDto } from './dto/update-checklist.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ChecklistService {
  constructor(private prisma: PrismaService) { }


  async create(dto: CreateChecklistDto) {
    // Verifica se o Challenge já tem um Checklist
    const existing = await this.prisma.checklist.findUnique({
      where: { challengeId: dto.challengeId },
    });

    if (existing) {
      throw new ConflictException('Este desafio já possui um checklist.');
    }

    // Conta quantos campos booleanos são true
    const booleanFields = [
      dto.technicalFeasibility,
      dto.potentialImpact,
      dto.marketDemand,
      dto.financialFeasibility,
      dto.rightTiming,
      dto.innovation,
      dto.scalability,
      dto.goalClarity,
      dto.acceptableRisks,
      dto.availableResources,
    ];

    const trueCount = booleanFields.filter((v) => v === true).length;

    // Define o status com base na contagem de "true"
    const status = trueCount >= 6 ? 'APPROVED' : 'DENIED';

    // Cria o checklist
    const checklist = await this.prisma.checklist.create({
      data: {
        ...dto,
        status, // adiciona o campo de status
      },
    });

    return {
      message: `Checklist ${status.toLowerCase()} com ${trueCount} critérios positivos.`,
      status,
      checklist,
    };
  }

  async findAll() {
    return this.prisma.checklist.findMany({
      include: { challenge: true },
    });
  }

  async findOne(id: number) {
    const checklist = await this.prisma.checklist.findUnique({
      where: { id },
      include: { challenge: true },
    });

    if (!checklist) throw new NotFoundException('Checklist não encontrado.');
    return checklist;
  }

  async findByChallenge(challengeId: string) {
    const checklist = await this.prisma.checklist.findUnique({
      where: { challengeId },
      include: { challenge: true },
    });

    if (!checklist) throw new NotFoundException('Checklist não encontrado para este desafio.');
    return checklist;
  }

  async update(id: number, dto: UpdateChecklistDto) {
    await this.findOne(id); // Garante que existe

    return this.prisma.checklist.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.checklist.delete({ where: { id } });
  }

}
