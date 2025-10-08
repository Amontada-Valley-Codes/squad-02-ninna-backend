import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException } from '@nestjs/common';
import { IdeaLikeService } from '../idea-like.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('IdeaLikeService Unit Tests', () => {
  let service: IdeaLikeService;
  let prisma: PrismaService;

  const mockUserId = 'user1';
  const mockIdeaId = 'idea1';

  const mockPrisma = {
    ideaLike: {
      create: jest.fn(),
      delete: jest.fn(),
      count: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IdeaLikeService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<IdeaLikeService>(IdeaLikeService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('like', () => {
    it('should create a like', async () => {
      (prisma.ideaLike.create as jest.Mock).mockResolvedValue({ ideaId: mockIdeaId, userId: mockUserId });

      const result = await service.like(mockIdeaId, mockUserId);
      expect(result).toEqual({ ideaId: mockIdeaId, userId: mockUserId });
      expect(prisma.ideaLike.create).toHaveBeenCalledWith({
        data: { ideaId: mockIdeaId, userId: mockUserId },
      });
    });

    it('should throw ConflictException if already liked', async () => {
      (prisma.ideaLike.create as jest.Mock).mockRejectedValue(new Error());
      await expect(service.like(mockIdeaId, mockUserId)).rejects.toThrow(ConflictException);
    });
  });

  describe('unlike', () => {
    it('should remove a like', async () => {
      (prisma.ideaLike.delete as jest.Mock).mockResolvedValue({ ideaId: mockIdeaId, userId: mockUserId });

      const result = await service.unlike(mockIdeaId, mockUserId);
      expect(result).toEqual({ ideaId: mockIdeaId, userId: mockUserId });
      expect(prisma.ideaLike.delete).toHaveBeenCalledWith({
        where: { ideaId_userId: { ideaId: mockIdeaId, userId: mockUserId } },
      });
    });
  });

  describe('count', () => {
    it('should return total likes of an idea', async () => {
      (prisma.ideaLike.count as jest.Mock).mockResolvedValue(7);

      const result = await service.count(mockIdeaId);
      expect(result).toEqual({ ideaId: mockIdeaId, likes: 7 });
      expect(prisma.ideaLike.count).toHaveBeenCalledWith({ where: { ideaId: mockIdeaId } });
    });
  });
});
