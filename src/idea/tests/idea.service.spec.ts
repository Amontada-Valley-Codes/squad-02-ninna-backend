import { IdeaService } from '../idea.service';
import { PrismaService } from '../../prisma/prisma.service';
import { NotFoundException, ForbiddenException } from '@nestjs/common';

describe('IdeaService Unit Tests', () => {
  let service: IdeaService;
  let prisma: PrismaService;

  const mockUser = { id: 'userId', role: 'COMMON' };

  const mockPrisma = {
    idea: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(() => {
    prisma = mockPrisma as any;
    service = new IdeaService(prisma);
  });

  it('Service deve estar definido', () => {
    expect(service).toBeDefined();
  });

  it('create: deve criar uma nova ideia', async () => {
    const dto = { title: 'Nova Ideia', description: 'Descrição', challengeId: 'challenge1' };
    (prisma.idea.create as jest.Mock).mockResolvedValue({ id: '1', ...dto, userId: mockUser.id, companyId: 'companyId' });

    const result = await service.create(dto, mockUser.id, 'companyId');
    expect(result).toEqual({ id: '1', ...dto, userId: mockUser.id, companyId: 'companyId' });
    expect(prisma.idea.create).toHaveBeenCalledWith({
      data: { ...dto, userId: mockUser.id, companyId: 'companyId' },
    });
  });

  it('findByChallenge: deve retornar ideias de um desafio', async () => {
    const challengeId = 'challenge1';
    const mockIdeas = [{ id: '1', challengeId }];
    (prisma.idea.findMany as jest.Mock).mockResolvedValue(mockIdeas);

    const result = await service.findByChallenge(challengeId);
    expect(result).toEqual(mockIdeas);
    expect(prisma.idea.findMany).toHaveBeenCalledWith({
      where: { challengeId },
      include: { author: true, likes: true, comments: true },
    });
  });

  it('update: deve atualizar ideia existente', async () => {
    const dto = { title: 'Atualizada' };
    const idea = { id: '1', userId: mockUser.id };
    (prisma.idea.findUnique as jest.Mock).mockResolvedValue(idea);
    (prisma.idea.update as jest.Mock).mockResolvedValue({ ...idea, ...dto });

    const result = await service.update('1', dto, mockUser.id);
    expect(result).toEqual({ ...idea, ...dto });
    expect(prisma.idea.update).toHaveBeenCalledWith({ where: { id: '1' }, data: dto });
  });

  it('update: deve lançar NotFoundException se ideia não existir', async () => {
    (prisma.idea.findUnique as jest.Mock).mockResolvedValue(null);

    await expect(service.update('1', {}, mockUser.id)).rejects.toThrow(NotFoundException);
  });

  it('update: deve lançar ForbiddenException se usuário não for dono', async () => {
    const idea = { id: '1', userId: 'outraId' };
    (prisma.idea.findUnique as jest.Mock).mockResolvedValue(idea);

    await expect(service.update('1', {}, mockUser.id)).rejects.toThrow(ForbiddenException);
  });

  it('remove: deve deletar ideia se for dono ou MANAGER', async () => {
    const idea = { id: '1', userId: mockUser.id };
    (prisma.idea.findUnique as jest.Mock).mockResolvedValue(idea);
    (prisma.idea.delete as jest.Mock).mockResolvedValue({ id: '1' });

    const result = await service.remove('1', mockUser.id, mockUser.role);
    expect(result).toEqual({ id: '1' });
    expect(prisma.idea.delete).toHaveBeenCalledWith({ where: { id: '1' } });
  });

  it('remove: deve permitir MANAGER deletar ideia de outro usuário', async () => {
    const idea = { id: '1', userId: 'outraId' };
    (prisma.idea.findUnique as jest.Mock).mockResolvedValue(idea);
    (prisma.idea.delete as jest.Mock).mockResolvedValue({ id: '1' });

    const result = await service.remove('1', mockUser.id, 'MANAGER');
    expect(result).toEqual({ id: '1' });
    expect(prisma.idea.delete).toHaveBeenCalledWith({ where: { id: '1' } });
  });

  it('remove: deve lançar NotFoundException se ideia não existir', async () => {
    (prisma.idea.findUnique as jest.Mock).mockResolvedValue(null);
    await expect(service.remove('1', mockUser.id, mockUser.role)).rejects.toThrow(NotFoundException);
  });

  it('remove: deve lançar ForbiddenException se usuário não for dono nem MANAGER', async () => {
    const idea = { id: '1', userId: 'outraId' };
    (prisma.idea.findUnique as jest.Mock).mockResolvedValue(idea);

    await expect(service.remove('1', mockUser.id, 'COMMON')).rejects.toThrow(ForbiddenException);
  });
});
