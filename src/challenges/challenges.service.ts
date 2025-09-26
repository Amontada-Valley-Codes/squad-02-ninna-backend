import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';

@Injectable()
export class ChallengesService {
  constructor(private prisma: PrismaService) { }

  async create(dto, companyId, userId) {
    const startDate = new Date(dto.startDate + 'T00:00:00Z'); // início do dia
    const endDate = new Date(dto.endDate + 'T23:59:59Z'); // fim do dia

    return await this.prisma.challenge.create({
      data: {
        name: dto.name,
        theme: dto.theme,
        description: dto.description,
        startDate,
        endDate,
        visibility: dto.visibility ?? 'Internal',
        companyId,
        userId,
      },
    });
  }

  async findAll() {
    return await this.prisma.challenge.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async AllStatus(status) {
    return await this.prisma.challenge.findMany({
      where: { status },
      orderBy: { name: 'asc' },
    });
  }


  async  findOne(id: string) {
    return await this.prisma.challenge.findUnique({
      where: { id },
      include: { comments: true, votes: true },
    });
  }

  async update(id: string, data: Partial<CreateChallengeDto>) {
    const payload: any = { ...data };
    if (payload.startDate) payload.startDate = new Date(payload.startDate + 'T00:00:00Z');
    if (payload.endDate) payload.endDate = new Date(payload.endDate + 'T23:59:59Z');
    return await this.prisma.challenge.update({ where: { id }, data: payload });
  }

  remove(id: string) {
    return this.prisma.challenge.delete({ where: { id } });
  }

  async updadeStatus(id, Status){
    const upStatus = await this.prisma.challenge.update({
      where: {id},
      data: {status: Status}
    })

  }
}
