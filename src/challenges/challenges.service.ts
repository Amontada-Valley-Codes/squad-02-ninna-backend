import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';

@Injectable()
export class ChallengesService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateChallengeDto) {
    return this.prisma.challenge.create({
      data: {
        nome: dto.nome,
        tema: dto.tema,
        descricao: dto.descricao,
        privacidade: dto.privacidade,
        dataInicio: new Date(dto.dataInicio),
        dataFim: new Date(dto.dataFim),
        status: dto.status ?? 'ATIVO',
      },
    });
  }

  findAll() {
    return this.prisma.challenge.findMany({
    orderBy: { nome: 'asc' },
    })
  }

  findOne(id: string) {
    return this.prisma.challenge.findUnique({
      where: { id },
      include: { stages: { orderBy: { ordem: 'asc' } }, ideias: true },
    });
  }

  update(id: string, data: Partial<CreateChallengeDto>) {
    const payload: any = { ...data };
    if (payload.dataInicio) payload.dataInicio = new Date(payload.dataInicio);
    if (payload.dataFim) payload.dataFim = new Date(payload.dataFim);
    return this.prisma.challenge.update({ where: { id }, data: payload });
  }

  remove(id: string) {
    return this.prisma.challenge.delete({ where: { id } });
  }
}