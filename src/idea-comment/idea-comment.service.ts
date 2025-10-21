import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateIdeaCommentDto } from './dto/create-idea-comment.dto';

@Injectable()
export class IdeaCommentService {
  constructor(private prisma: PrismaService) { }

  async create(dto: CreateIdeaCommentDto, userId: string) {
    return this.prisma.ideaComment.create({
      data: {
        ...dto,
        userId,
      },
      include: {
        user: {
          select: { name: true, pictures: true }
        }
      }
    });
  }

  async findByIdea(ideaId: string, page: number, limit: number) {
    const skip = (page - 1) * limit;

    return this.prisma.ideaComment.findMany({
      where: { ideaId },
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' }, // opcional, para ordenar os comentários mais recentes primeiro
      select: {
        id: true,
        ideaId: true,
        text: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            companyId: true,
            pictures: true,
          },
        },
      },
    });
  }



  async update(commentId: string, dto, userId: string) {
    const comment = await this.prisma.ideaComment.findUnique({
      where: { id: commentId },
    });

    if (!comment) throw new NotFoundException('Comentário não encontrado');
    if (comment.userId !== userId)
      throw new ForbiddenException('Você não pode editar um comentário que não é seu');

    return this.prisma.ideaComment.update({
      where: { id: commentId },
      data: { ...dto },
      include: {
        user: {
          select: { name: true, pictures: true }
        }
      }
    });
  }

  async remove(commentId: string, userId: string, role: string) {
    const comment = await this.prisma.ideaComment.findUnique({
      where: { id: commentId },
    });

    if (!comment) throw new NotFoundException('Comentário não encontrado');
    if (comment.userId !== userId && role !== 'MANAGER')
      throw new ForbiddenException('Você não pode apagar um comentário que não é seu');

    return this.prisma.ideaComment.delete({ where: { id: commentId } })

  }
}
