import { Test, TestingModule } from '@nestjs/testing';
import { StartupController } from '../startup.controller';
import { StartupService } from '../startup.service';
import { CreateStartupDto } from '../dto/create-startup.dto';
import { UpdateStartupDto } from '../dto/update-startup.dto';
import { Segment, Technology } from '@prisma/client';

describe('StartupController Unit Tests', () => {
  let controller: StartupController;
  let service: StartupService;

  const mockService = {
    create: jest.fn().mockImplementation((dto: CreateStartupDto) => ({ id: '1', ...dto })),
    findAll: jest.fn().mockResolvedValue(['startup1', 'startup2']),
    segmentFilter: jest.fn().mockImplementation((segments: Segment | Segment[]) => {
      const arr = Array.isArray(segments) ? segments : [segments];
      return arr.map((s) => `filtered-${s}`);
    }),
    technologyFilter: jest.fn().mockImplementation((technologies: Technology | Technology[]) => {
      const arr = Array.isArray(technologies) ? technologies : [technologies];
      return arr.map((t) => `filtered-${t}`);
    }),
    update: jest.fn().mockImplementation((id: string, dto: UpdateStartupDto) => ({ id, ...dto })),
    remove: jest.fn().mockImplementation((id: string) => ({ id })),
  };

  beforeEach(() => {
    service = mockService as any;
    controller = new StartupController(service);
  });

  it('Controller deve estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('create: deve criar uma startup', async () => {
    const dto: CreateStartupDto = {
      name: 'Startup Test',
      cnpj: '123456789',
      segment: [Segment.AI],
      technologies: [Technology.AI],
      problems: 'Problema exemplo',
      stage: 'IDEATION',
      location: 'São Paulo',
      founders: ['Founder 1'],
      pitch: 'Pitch exemplo',
      links: ['https://link.com'],
    };

    const result = await controller.create(dto);
    expect(result).toEqual({ id: '1', ...dto });
    expect(mockService.create).toHaveBeenCalledWith(dto);
  });

  it('findAll: deve listar todas as startups', async () => {
    const result = await controller.findAll();
    expect(result).toEqual(['startup1', 'startup2']);
    expect(mockService.findAll).toHaveBeenCalled();
  });

  it('segmentFilter: deve filtrar startups por segmento', async () => {
  const result = await controller.segmentFilter(Segment.AI);
  expect(result).toEqual(['filtered-AI']);
  expect(mockService.segmentFilter).toHaveBeenCalledWith(Segment.AI); // ✅ sem colchetes
});


  it('technologyFilter: deve filtrar startups por tecnologia', async () => {
    const result = await controller.technologyFilter([Technology.AI]);
    expect(result).toEqual(['filtered-AI']);
    expect(mockService.technologyFilter).toHaveBeenCalledWith([Technology.AI]);
  });

  it('update: deve atualizar uma startup', async () => {
    const dto: UpdateStartupDto = { name: 'Startup Atualizada' };
    const result = await controller.update('1', dto);
    expect(result).toEqual({ id: '1', ...dto });
    expect(mockService.update).toHaveBeenCalledWith('1', dto);
  });

  it('remove: deve remover uma startup', async () => {
    const result = await controller.remove('1');
    expect(result).toEqual({ id: '1' });
    expect(mockService.remove).toHaveBeenCalledWith('1');
  });
});
