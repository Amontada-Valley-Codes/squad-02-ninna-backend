import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';

@Injectable()
export class ChallengesService {
  constructor(private prisma: PrismaService) { }

  create(dto, companyId, userId) {
    const startDate = new Date(dto.startDate + 'T00:00:00Z'); // início do dia
    const endDate = new Date(dto.endDate + 'T23:59:59Z'); // fim do dia

    return this.prisma.challenge.create({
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

  findAll() {
    return this.prisma.challenge.findMany({
      orderBy: { name: 'asc' },
    });
  }

  AllStatus(status) {
    return this.prisma.challenge.findMany({
      where: { status },
      orderBy: { name: 'asc' },
    });
  }


  findOne(id: string) {
    return this.prisma.challenge.findUnique({
      where: { id },
      include: { comments: true, votes: true },
    });
  }

  update(id: string, data: Partial<CreateChallengeDto>) {
    const payload: any = { ...data };
    if (payload.startDate) payload.startDate = new Date(payload.startDate + 'T00:00:00Z');
    if (payload.endDate) payload.endDate = new Date(payload.endDate + 'T23:59:59Z');
    return this.prisma.challenge.update({ where: { id }, data: payload });
  }

  remove(id: string) {
    return this.prisma.challenge.delete({ where: { id } });
  }
}
