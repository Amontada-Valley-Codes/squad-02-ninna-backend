import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateIdeaDto } from './dto/create-idea.dto';
import { UpdateIdeaDto } from './dto/update-idea.dto';
import { connect } from 'http2';

@Injectable()
export class IdeaService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateIdeaDto, userId: string, companyId: string) {
    return this.prisma.idea.create({
      data: {
        ...dto,
        userId,
        companyId,
      },
    });
  }

  async findByChallenge(challengeId: string) {
    return this.prisma.idea.findMany({
      where: { challengeId },
      include: {
        author: true,
        likes: true,
        comments: true,
      },
    });
  }

  async update(id: string, dto: UpdateIdeaDto) {
    const idea = await this.prisma.idea.findUnique({ where: { id } });
    if (!idea) throw new NotFoundException('Idea not found');

    return this.prisma.idea.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    return this.prisma.idea.delete({ where: { id } });
  }
}
