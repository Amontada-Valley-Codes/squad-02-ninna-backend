import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateIdeaCommentDto } from './dto/create-idea-comment.dto';

@Injectable()
export class IdeaCommentService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateIdeaCommentDto, userId: string) {
    return this.prisma.ideaComment.create({
      data: {
        ...dto,
        userId,
      },
    });
  }

  async findByIdea(ideaId: string) {
    return this.prisma.ideaComment.findMany({
      where: { ideaId },
      include: { user: true },
    });
  }
}
