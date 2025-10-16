import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateIdeaDto } from './dto/create-idea.dto';
import { UpdateIdeaDto } from './dto/update-idea.dto';

@Injectable()
export class IdeaService {
  constructor(private prisma: PrismaService) { }


  async create(dto: CreateIdeaDto, userId: string, companyId: string) {
    return this.prisma.idea.create({
      data: {
        ...dto,
        userId,
        companyId,
      },
      include: {
        author: {
          select: {name: true, pictures: true}
        }
      }
    });
  }


  async findByChallenge(challengeId: string) {
    return this.prisma.idea.findMany({
      where: { challengeId },
      select: {
        id: true,
        title: true,
        description: true,
        createdAt: false,
        updatedAt: false,
        author: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            companyId: true,
            pictures: true,
          },
        },
        likes: false,
        comments: false,
      },
    });
  }


  async update(id: string, dto: UpdateIdeaDto, userId: string) {
    const idea = await this.prisma.idea.findUnique({ where: { id } });

    if (!idea) throw new NotFoundException('Ideia não encontrada');
    if (idea.userId !== userId)
      throw new ForbiddenException('Você não pode editar uma ideia que não é sua');

    return this.prisma.idea.update({
      where: { id },
      data: dto,
      include: {
        author: {
          select: { name: true, pictures: true }
        }
      } 
    });
  }


  async remove(id: string, userId: string, role: string) {
    const idea = await this.prisma.idea.findUnique({ where: { id } });

    if (!idea) throw new NotFoundException('Ideia não encontrada');
    if (idea.userId !== userId && role !== 'MANAGER')
      throw new ForbiddenException('Você não tem permissão para deletar esta ideia');

    return this.prisma.idea.delete({ where: { id } });
  }


  async getTopIdeas(limit) {
    return this.prisma.idea.findMany({
      include: {
        _count: {
          select: { comments: true, likes: true },
        },
        author: { select: { id: true, name: true, pictures: true } },
        challenge: { select: { id: true, name: true } },
      },
      orderBy: [
        { comments: { _count: 'desc' } },
        { likes: { _count: 'desc' } },
      ],
      take: limit,
    });
  }
}
