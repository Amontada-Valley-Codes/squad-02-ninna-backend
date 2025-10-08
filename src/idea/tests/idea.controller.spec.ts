import { IdeaController } from '../idea.controller';
import { IdeaService } from '../idea.service';
import { CreateIdeaDto } from '../dto/create-idea.dto';
import { UpdateIdeaBodyDto } from '../dto/update-idea-body.dto';

describe('IdeaController Unit Tests', () => {
  let controller: IdeaController;
  let service: IdeaService;

  const mockUser = { id: 'userId', companyId: 'companyId', role: 'COMMON' };

  const mockService = {
    create: jest.fn().mockImplementation((dto: CreateIdeaDto, userId: string, companyId: string) => ({
      id: '1',
      ...dto,
      userId,
      companyId,
    })),
    findByChallenge: jest.fn().mockImplementation((challengeId: string) => [`mockIdea-${challengeId}`]),
    update: jest.fn().mockImplementation((id: string, dto: UpdateIdeaBodyDto, userId: string) => ({
      id,
      ...dto,
      userId,
    })),
    remove: jest.fn().mockImplementation((id: string, userId: string, role: string) => ({ id, removedBy: role })),
  };

  beforeEach(() => {
    service = mockService as any;
    controller = new IdeaController(service);
  });

  it('Controller deve estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('create: deve criar uma nova ideia', async () => {
    const dto: CreateIdeaDto = {
      title: 'Nova Ideia',
      description: 'Descrição da ideia',
      challengeId: 'challenge1',
    };

    const result = await controller.create(dto, mockUser.id, mockUser.companyId);
    expect(result).toEqual({ id: '1', ...dto, userId: mockUser.id, companyId: mockUser.companyId });
    expect(mockService.create).toHaveBeenCalledWith(dto, mockUser.id, mockUser.companyId);
  });

  it('findByChallenge: deve listar ideias de um desafio', async () => {
    const result = await controller.findByChallenge('challenge1');
    expect(result).toEqual(['mockIdea-challenge1']);
    expect(mockService.findByChallenge).toHaveBeenCalledWith('challenge1');
  });

  it('update: deve atualizar uma ideia', async () => {
    const dto: UpdateIdeaBodyDto = { title: 'Ideia Atualizada', description: 'Nova descrição' };
    const result = await controller.update('1', dto, mockUser.id);
    expect(result).toEqual({ id: '1', ...dto, userId: mockUser.id });
    expect(mockService.update).toHaveBeenCalledWith('1', dto, mockUser.id);
  });

  it('remove: deve remover uma ideia', async () => {
    const result = await controller.remove('1', mockUser.id, mockUser.role);
    expect(result).toEqual({ id: '1', removedBy: mockUser.role });
    expect(mockService.remove).toHaveBeenCalledWith('1', mockUser.id, mockUser.role);
  });
});
