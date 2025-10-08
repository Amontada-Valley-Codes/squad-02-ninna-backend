import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { StartupService } from '../startup.service';
import { PrismaService } from '../../prisma/prisma.service';
import { Segment, Technology, StartupStage } from '@prisma/client';
import { CreateStartupDto } from '../dto/create-startup.dto';
import { UpdateStartupDto } from '../dto/update-startup.dto';

describe('StartupService', () => {
  let service: StartupService;
  let prisma: PrismaService;

  const mockPrisma = {
    startup: {
      findUnique: jest.fn(),
      create: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      upsert: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StartupService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<StartupService>(StartupService);
    prisma = module.get<PrismaService>(PrismaService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // CREATE
  it('create: deve criar uma nova startup', async () => {
    const dto: CreateStartupDto = {
      name: 'Startup X',
      cnpj: '12345678000100',
      segment: [Segment.AI],
      technologies: [Technology.IOT],
      problems: 'Automação',
      stage: StartupStage.IDEATION,
      location: 'São Paulo',
      founders: ['Founder 1'],
      pitch: 'Pitch da startup',
      links: ['https://link1.com'],
    };

    (prisma.startup.findUnique as jest.Mock).mockResolvedValue(null);
    (prisma.startup.create as jest.Mock).mockResolvedValue({ id: '1', ...dto });

    const result = await service.create(dto);
    expect(result).toEqual({ id: '1', ...dto });
    expect(prisma.startup.findUnique).toHaveBeenCalledWith({ where: { cnpj: dto.cnpj } });
    expect(prisma.startup.create).toHaveBeenCalled();
  });

  it('create: deve lançar ConflictException se CNPJ já existir', async () => {
    const dto: CreateStartupDto = {
      name: 'Startup X',
      cnpj: '123',
      segment: [Segment.AI],
      technologies: [Technology.IOT],
      problems: 'Automação',
      stage: StartupStage.IDEATION,
      location: 'São Paulo',
      founders: ['Founder 1'],
      pitch: 'Pitch',
      links: ['https://link.com'],
    };

    (prisma.startup.findUnique as jest.Mock).mockResolvedValue({ id: '1', cnpj: '123' });

    await expect(service.create(dto)).rejects.toThrow(ConflictException);
  });

  // FIND ALL
  it('findAll: deve retornar todas as startups', async () => {
    (prisma.startup.findMany as jest.Mock).mockResolvedValue(['s1', 's2']);
    const result = await service.findAll();
    expect(result).toEqual(['s1', 's2']);
  });

  // SEGMENT FILTER
  it('segmentFilter: deve filtrar startups por segmento', async () => {
    const startups = [{ id: '1', segment: [Segment.AI] }];
    (prisma.startup.findMany as jest.Mock).mockResolvedValue(startups);

    const result = await service.segmentFilter(Segment.AI);
    expect(result).toEqual(startups);
    expect(prisma.startup.findMany).toHaveBeenCalledWith({
      where: { segment: { has: Segment.AI } },
    });
  });

  // TECHNOLOGY FILTER
  it('technologyFilter: deve filtrar startups por tecnologia', async () => {
    const startups = [{ id: '2', technologies: [Technology.IOT] }];
    (prisma.startup.findMany as jest.Mock).mockResolvedValue(startups);

    const result = await service.technologyFilter([Technology.IOT]);
    expect(result).toEqual(startups);
    expect(prisma.startup.findMany).toHaveBeenCalledWith({
      where: { technologies: { hasSome: [Technology.IOT] } },
    });
  });

  // UPDATE
  it('update: deve atualizar uma startup existente', async () => {
    const dto: UpdateStartupDto = {
      name: 'Nova Startup',
      segment: [Segment.AI],
      technologies: [Technology.IOT],
      problems: 'Nova necessidade',
      stage: StartupStage.OPERATION,
      location: 'Rio de Janeiro',
      founders: ['Founder Updated'],
      pitch: 'Novo pitch',
      links: ['https://novo-link.com'],
    };

    (prisma.startup.findUnique as jest.Mock).mockResolvedValue({ id: '1' });
    (prisma.startup.update as jest.Mock).mockResolvedValue({ id: '1', ...dto });

    const result = await service.update('1', dto);
    expect(result).toEqual({ id: '1', ...dto });
    expect(prisma.startup.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: {
        ...dto,
        segment: dto.segment,
        technologies: dto.technologies,
        problems: dto.problems,
        stage: dto.stage,
      },
    });
  });

  it('update: deve lançar NotFoundException se não encontrar ID', async () => {
    (prisma.startup.findUnique as jest.Mock).mockResolvedValue(null);
    await expect(service.update('99', {} as any)).rejects.toThrow(NotFoundException);
  });

  // REMOVE
  it('remove: deve remover uma startup existente', async () => {
    (prisma.startup.findUnique as jest.Mock).mockResolvedValue({ id: '1' });
    (prisma.startup.delete as jest.Mock).mockResolvedValue({ id: '1' });

    const result = await service.remove('1');
    expect(result).toEqual({ id: '1' });
    expect(prisma.startup.delete).toHaveBeenCalledWith({ where: { id: '1' } });
  });

  it('remove: deve lançar NotFoundException se não encontrar startup', async () => {
    (prisma.startup.findUnique as jest.Mock).mockResolvedValue(null);
    await expect(service.remove('123')).rejects.toThrow(NotFoundException);
  });
});
