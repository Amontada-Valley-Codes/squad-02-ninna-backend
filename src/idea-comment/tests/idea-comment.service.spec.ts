import { Test, TestingModule } from '@nestjs/testing';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { IdeaCommentService } from '../idea-comment.service';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateIdeaCommentDto } from '../dto/create-idea-comment.dto';

describe('IdeaCommentService Unit Tests', () => {
  let service: IdeaCommentService;
  let prisma: PrismaService;

  const mockUserId = 'userId';
  const mockManagerRole = 'MANAGER';
  const mockCommonRole = 'COMMON';

  const mockPrisma = {
    ideaComment: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IdeaCommentService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<IdeaCommentService>(IdeaCommentService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a comment', async () => {
      const dto: CreateIdeaCommentDto = { text: 'Novo comentário', ideaId: '1' };
      (prisma.ideaComment.create as jest.Mock).mockResolvedValue({
        id: '1',
        ...dto,
        userId: mockUserId,
      });

      const result = await service.create(dto, mockUserId);
      expect(result).toEqual({ id: '1', ...dto, userId: mockUserId });
      expect(prisma.ideaComment.create).toHaveBeenCalledWith({ data: { ...dto, userId: mockUserId } });
    });
  });

  describe('findByIdea', () => {
    it('should return all comments of an idea', async () => {
      (prisma.ideaComment.findMany as jest.Mock).mockResolvedValue(['comment1', 'comment2']);
      const result = await service.findByIdea('1');
      expect(result).toEqual(['comment1', 'comment2']);
      expect(prisma.ideaComment.findMany).toHaveBeenCalledWith({
        where: { ideaId: '1' },
        include: { user: true },
      });
    });
  });

  describe('update', () => {
    it('should update comment if user is owner', async () => {
      const dto = { text: 'Atualizado' };
      (prisma.ideaComment.findUnique as jest.Mock).mockResolvedValue({ id: '1', userId: mockUserId });
      (prisma.ideaComment.update as jest.Mock).mockResolvedValue({ id: '1', userId: mockUserId, ...dto });

      const result = await service.update('1', dto, mockUserId);
      expect(result).toEqual({ id: '1', userId: mockUserId, ...dto });
      expect(prisma.ideaComment.update).toHaveBeenCalledWith({ where: { id: '1' }, data: { ...dto } });
    });

    it('should throw NotFoundException if comment does not exist', async () => {
      (prisma.ideaComment.findUnique as jest.Mock).mockResolvedValue(null);
      await expect(service.update('1', { text: 'x' }, mockUserId)).rejects.toThrow(NotFoundException);
    });

    it('should throw ForbiddenException if user is not owner', async () => {
      (prisma.ideaComment.findUnique as jest.Mock).mockResolvedValue({ id: '1', userId: 'otherUser' });
      await expect(service.update('1', { text: 'x' }, mockUserId)).rejects.toThrow(ForbiddenException);
    });
  });

  describe('remove', () => {
    it('should remove comment if user is owner', async () => {
      (prisma.ideaComment.findUnique as jest.Mock).mockResolvedValue({ id: '1', userId: mockUserId });
      (prisma.ideaComment.delete as jest.Mock).mockResolvedValue({ id: '1' });

      const result = await service.remove('1', mockUserId, mockCommonRole);
      expect(result).toEqual({ id: '1' });
      expect(prisma.ideaComment.delete).toHaveBeenCalledWith({ where: { id: '1' } });
    });

    it('should remove comment if user is MANAGER', async () => {
      (prisma.ideaComment.findUnique as jest.Mock).mockResolvedValue({ id: '1', userId: 'otherUser' });
      (prisma.ideaComment.delete as jest.Mock).mockResolvedValue({ id: '1' });

      const result = await service.remove('1', mockUserId, mockManagerRole);
      expect(result).toEqual({ id: '1' });
      expect(prisma.ideaComment.delete).toHaveBeenCalledWith({ where: { id: '1' } });
    });

    it('should throw NotFoundException if comment does not exist', async () => {
      (prisma.ideaComment.findUnique as jest.Mock).mockResolvedValue(null);
      await expect(service.remove('1', mockUserId, mockCommonRole)).rejects.toThrow(NotFoundException);
    });

    it('should throw ForbiddenException if user is not owner nor MANAGER', async () => {
      (prisma.ideaComment.findUnique as jest.Mock).mockResolvedValue({ id: '1', userId: 'otherUser' });
      await expect(service.remove('1', mockUserId, mockCommonRole)).rejects.toThrow(ForbiddenException);
    });
  });
});
