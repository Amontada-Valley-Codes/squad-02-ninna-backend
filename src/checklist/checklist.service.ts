import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateChecklistDto } from './dto/create-checklist.dto';
import { UpdateChecklistDto } from './dto/update-checklist.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ChecklistService {
  constructor(private prisma: PrismaService) { }

  /**
   * Cria um novo checklist para um desafio.
   * @param dto Dados do checklist a ser criado
   * @returns Mensagem, status e o checklist criado
   */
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
        status,
      },
    });

    return {
      message: `Checklist ${status.toLowerCase()} com ${trueCount} critérios positivos.`,
      status,
      checklist,
    };
  }

  /**
   * Retorna todos os checklists
   * @returns Lista de checklists
   */
  async findAll() {
    return this.prisma.checklist.findMany({
      include: { challenge: true },
    });
  }

  /**
   * Retorna um checklist pelo ID
   * @param id ID do checklist
   * @returns Checklist encontrado
   */
  async findOne(id: string) {
    const checklist = await this.prisma.checklist.findUnique({
      where: { id },
      include: { challenge: true },
    });

    if (!checklist) throw new NotFoundException('Checklist não encontrado.');
    return checklist;
  }

  /**
   * Retorna um checklist pelo ID do desafio
   * @param challengeId ID do desafio
   * @returns Checklist encontrado
   */
  async findByChallenge(challengeId: string) {
    const checklist = await this.prisma.checklist.findUnique({
      where: { challengeId },
      include: { challenge: true },
    });

    if (!checklist) throw new NotFoundException('Checklist não encontrado para este desafio.');
    return checklist;
  }

  /**
   * Atualiza um checklist existente
   * Conta os critérios positivos e define o status (APPROVED ou DENIED)
   * @param id ID do checklist
   * @param dto Dados para atualização
   * @returns Mensagem, status e checklist atualizado
   */
  async update(id: string, dto: UpdateChecklistDto) {
    const checklist = await this.findOne(id);

    const updatedChecklist = await this.prisma.checklist.update({
      where: { id },
      data: dto,
    });

    const booleanFields: (keyof UpdateChecklistDto)[] = [
      'technicalFeasibility',
      'potentialImpact',
      'marketDemand',
      'financialFeasibility',
      'rightTiming',
      'innovation',
      'scalability',
      'goalClarity',
      'acceptableRisks',
      'availableResources',
    ];

    const trueCount = booleanFields.reduce((count, field) => {
      if (updatedChecklist[field]) count++;
      return count;
    }, 0);

    const status = trueCount >= 7 ? 'APPROVED' : 'DENIED';

    const finalChecklist = await this.prisma.checklist.update({
      where: { id },
      data: { status },
    });

    return {
      message: `Checklist ${status.toLowerCase()} com ${trueCount} critérios positivos.`,
      status,
      checklist: finalChecklist,
    };
  }

  /**
   * Remove um checklist pelo ID
   * @param id ID do checklist a ser removido
   * @returns Checklist deletado
   */
  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.checklist.delete({ where: { id } });
  }
}
