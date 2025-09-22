import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';

@Injectable()
export class ChallengesService {
  constructor(private prisma: PrismaService) { }

  create(dto: CreateChallengeDto, companyId: string, userId: string) {
    return this.prisma.challenge.create({
      data: {
        name: dto.name,
        theme: dto.theme,
        description: dto.description,
        startDate: new Date(dto.startDate),
        endDate: new Date(dto.endDate),
        visibility: dto.visibility ?? 'Internal',
        status: dto.status ?? 'IdeaGeneration',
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
    if (payload.startDate) payload.startDate = new Date(payload.startDate);
    if (payload.endDate) payload.endDate = new Date(payload.endDate);
    return this.prisma.challenge.update({ where: { id }, data: payload });
  }

  remove(id: string) {
    return this.prisma.challenge.delete({ where: { id } });
  }
}
