import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class IdeaLikeService {
  constructor(private prisma: PrismaService) {}

  async like(ideaId: string, userId: string) {
    try {
      return await this.prisma.ideaLike.create({
        data: { ideaId, userId },
      });
    } catch {
      throw new ConflictException('Você já curtiu essa ideia.');
    }
  }

  async unlike(ideaId: string, userId: string) {
    return this.prisma.ideaLike.delete({
      where: { ideaId_userId: { ideaId, userId } },
    });
  }

  async count(ideaId: string) {
    const count = await this.prisma.ideaLike.count({ where: { ideaId } });
    return { ideaId, likes: count };
  }

  async hasLiked(ideaId: string, userId: string) {
  const like = await this.prisma.ideaLike.findUnique({
    where: { ideaId_userId: { ideaId, userId } },
  });
  return { liked: !!like };
}
}
