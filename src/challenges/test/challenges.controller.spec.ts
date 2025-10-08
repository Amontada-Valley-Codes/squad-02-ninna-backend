import { ChallengesController } from '../challenges.controller';
import { ChallengesService } from '../challenges.service';
import { CreateChallengeDto } from '../dto/create-challenge.dto';
import { UpdateChallengeDto } from '../dto/update-challenge.dto';
import { FunnelStage, Visibility } from '@prisma/client';

describe('ChallengesController Unit Tests', () => {
  let controller: ChallengesController;
  let service: ChallengesService;

  const mockUser = { id: 'userId', companyId: 'companyId' };

  const mockService = {
    create: jest.fn().mockImplementation((dto: CreateChallengeDto, companyId: string, userId: string) => ({
      id: '1',
      ...dto,
      companyId,
      userId,
    })),
    AllStatus: jest.fn().mockImplementation((status: FunnelStage, user: typeof mockUser) => [`mockChallenge-${status}`]),
    findAll: jest.fn().mockImplementation((user: typeof mockUser) => ['mockChallenge1', 'mockChallenge2']),
    findOne: jest.fn().mockImplementation((id: string, user: typeof mockUser) => ({ id, name: 'mockChallenge', user })),
    update: jest.fn().mockImplementation((id: string, dto: UpdateChallengeDto, user: typeof mockUser) => ({ id, ...dto, user })),
    remove: jest.fn().mockImplementation((id: string, user: typeof mockUser) => ({ id })),
    updateStatus: jest.fn().mockImplementation((id: string, status: FunnelStage, user: typeof mockUser) => ({ id, status })),
  };

  beforeEach(() => {
    service = mockService as any;
    controller = new ChallengesController(service);
  });

  it('Controller deve estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('create: deve criar um desafio', async () => {
    const dto: CreateChallengeDto = {
      name: 'Novo Desafio',
      theme: 'Tema Exemplo',
      description: 'Descrição do desafio',
      startDate: new Date().toISOString(),
      endDate: new Date().toISOString(),
      visibility: Visibility.PUBLIC,
    };

    const result = await controller.create(dto, mockUser.companyId, mockUser.id);
    expect(result).toEqual({ id: '1', ...dto, companyId: mockUser.companyId, userId: mockUser.id });
    expect(mockService.create).toHaveBeenCalledWith(dto, mockUser.companyId, mockUser.id);
  });

  it('AllStatus: deve listar desafios por status', async () => {
    const result = await controller.AllStatus(FunnelStage.IDEA_GENERATION, mockUser);
    expect(result).toEqual(['mockChallenge-IDEA_GENERATION']);
    expect(mockService.AllStatus).toHaveBeenCalledWith(FunnelStage.IDEA_GENERATION, mockUser);
  });

  it('findAll: deve listar todos os desafios', async () => {
    const result = await controller.findAll(mockUser);
    expect(result).toEqual(['mockChallenge1', 'mockChallenge2']);
    expect(mockService.findAll).toHaveBeenCalledWith(mockUser);
  });

  it('findOne: deve retornar um desafio pelo ID', async () => {
    const result = await controller.findOne('1', mockUser);
    expect(result).toEqual({ id: '1', name: 'mockChallenge', user: mockUser });
    expect(mockService.findOne).toHaveBeenCalledWith('1', mockUser);
  });

  it('update: deve atualizar um desafio', async () => {
    const dto: UpdateChallengeDto = { name: 'Desafio Atualizado' };
    const result = await controller.update('1', dto, mockUser);
    expect(result).toEqual({ id: '1', ...dto, user: mockUser });
    expect(mockService.update).toHaveBeenCalledWith('1', dto, mockUser);
  });

  it('remove: deve remover um desafio', async () => {
    const result = await controller.remove('1', mockUser);
    expect(result).toEqual({ id: '1' });
    expect(mockService.remove).toHaveBeenCalledWith('1', mockUser);
  });

  it('updateStatus: deve atualizar o status do desafio', async () => {
    const result = await controller.updateStatus('1', FunnelStage.EXPERIMENTATION, mockUser);
    expect(result).toEqual({ id: '1', status: FunnelStage.EXPERIMENTATION });
    expect(mockService.updateStatus).toHaveBeenCalledWith('1', FunnelStage.EXPERIMENTATION, mockUser);
  });
});
