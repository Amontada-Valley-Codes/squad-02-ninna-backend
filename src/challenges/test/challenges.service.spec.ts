import { Test, TestingModule } from '@nestjs/testing';
import { ChallengesService } from '../challenges.service';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateChallengeDto } from '../dto/create-challenge.dto';
import { UpdateChallengeDto } from '../dto/update-challenge.dto';
import { Visibility, FunnelStage } from '@prisma/client';
import { NotFoundException, ForbiddenException } from '@nestjs/common';

describe('ChallengesService Unit Tests', () => {
  let service: ChallengesService;
  let prisma: PrismaService;

  const mockUser = { id: 'userId', companyId: 'companyId' };

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const dateStr = `${yyyy}-${mm}-${dd}`; // 'YYYY-MM-DD'

  const mockChallenge = {
    id: '1',
    name: 'Novo Desafio',
    theme: 'Tema Exemplo',
    description: 'Descrição',
    startDate: new Date(dateStr + 'T00:00:00Z'),
    endDate: new Date(dateStr + 'T23:59:59Z'),
    visibility: Visibility.PUBLIC,
    companyId: mockUser.companyId,
    userId: mockUser.id,
  };

  const mockPrisma = {
    challenge: {
      create: jest.fn().mockResolvedValue(mockChallenge),
      findMany: jest.fn().mockResolvedValue([mockChallenge]),
      findUnique: jest.fn().mockResolvedValue(mockChallenge),
      update: jest.fn().mockResolvedValue(mockChallenge),
      delete: jest.fn().mockResolvedValue({ id: '1' }),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChallengesService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<ChallengesService>(ChallengesService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create: deve criar um desafio', async () => {
    const dto: CreateChallengeDto = {
      name: 'Novo Desafio',
      theme: 'Tema Exemplo',
      description: 'Descrição',
      startDate: dateStr,
      endDate: dateStr,
      visibility: Visibility.PUBLIC,
    };

    const result = await service.create(dto, mockUser.companyId, mockUser.id);
    expect(result).toEqual(mockChallenge);
    expect(prisma.challenge.create).toHaveBeenCalledWith({
      data: {
        ...dto,
        startDate: new Date(dto.startDate + 'T00:00:00Z'),
        endDate: new Date(dto.endDate + 'T23:59:59Z'),
        companyId: mockUser.companyId,
        userId: mockUser.id,
      },
    });
  });

  it('findAll: deve listar todos os desafios', async () => {
    const result = await service.findAll(mockUser);
    expect(result).toEqual([mockChallenge]);
    expect(prisma.challenge.findMany).toHaveBeenCalled();
  });

  it('AllStatus: deve listar desafios por status', async () => {
    const result = await service.AllStatus(FunnelStage.IDEA_GENERATION, mockUser);
    expect(result).toEqual([mockChallenge]);
    expect(prisma.challenge.findMany).toHaveBeenCalled();
  });

  it('findOne: deve retornar um desafio pelo ID', async () => {
    const result = await service.findOne('1', mockUser);
    expect(result).toEqual(mockChallenge);
    expect(prisma.challenge.findUnique).toHaveBeenCalledWith({ where: { id: '1' } });
  });

  it('update: deve atualizar um desafio', async () => {
    const dto: Partial<CreateChallengeDto> = { name: 'Desafio Atualizado' };
    const result = await service.update('1', dto, mockUser);
    expect(result).toEqual(mockChallenge);
    expect(prisma.challenge.update).toHaveBeenCalled();
  });

  it('remove: deve remover um desafio', async () => {
    const result = await service.remove('1', mockUser);
    expect(result).toEqual({ id: '1' });
    expect(prisma.challenge.delete).toHaveBeenCalledWith({ where: { id: '1' } });
  });

  it('updateStatus: deve atualizar o status do desafio', async () => {
    const result = await service.updateStatus('1', FunnelStage.EXPERIMENTATION, mockUser);
    expect(result).toEqual(mockChallenge);
    expect(prisma.challenge.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: { status: FunnelStage.EXPERIMENTATION },
    });
  });
});
