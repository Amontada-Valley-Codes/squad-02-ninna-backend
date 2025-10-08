import { Test, TestingModule } from '@nestjs/testing';
import { IdeaCommentController } from '../idea-comment.controller';
import { IdeaCommentService } from '../idea-comment.service';
import { CreateIdeaCommentDto } from '../dto/create-idea-comment.dto';
import { UpdateIdeaCommentDto } from '../dto/update-idea-comment.dto';

describe('IdeaCommentController Unit Tests', () => {
  let controller: IdeaCommentController;
  let service: IdeaCommentService;

  const mockUser = { id: 'userId', role: 'COMMON' };

  const mockService = {
    create: jest.fn().mockImplementation((dto: CreateIdeaCommentDto, userId: string) => ({
      id: '1',
      ...dto,
      userId,
    })),
    findByIdea: jest.fn().mockImplementation((ideaId: string) => [`mockComment-${ideaId}`]),
    update: jest.fn().mockImplementation((id: string, dto: { text: string }, userId: string) => ({
      id,
      ...dto,
      userId,
    })),
    remove: jest.fn().mockImplementation((id: string, userId: string, role: string) => ({ id })),
  };

  beforeEach(() => {
    service = mockService as any;
    controller = new IdeaCommentController(service);
  });

  it('Controller deve estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('create: deve criar um comentário', async () => {
    const dto: CreateIdeaCommentDto = { text: 'Novo comentário', ideaId: '1' };
    const result = await controller.create(dto, mockUser.id);
    expect(result).toEqual({ id: '1', ...dto, userId: mockUser.id });
    expect(mockService.create).toHaveBeenCalledWith(dto, mockUser.id);
  });

  it('findByIdea: deve listar comentários de uma ideia', async () => {
    const result = await controller.findByIdea('1');
    expect(result).toEqual(['mockComment-1']);
    expect(mockService.findByIdea).toHaveBeenCalledWith('1');
  });

  it('update: deve atualizar um comentário', async () => {
  // Força o dto.text a ser do tipo string
  const dto: UpdateIdeaCommentDto = { text: 'Comentário atualizado' };

  // Cria objeto compatível com CommentBodyDto
  const body: { text: string } = { text: dto.text! }; // "!" garante ao TS que não é undefined

  const result = await controller.update('1', body, mockUser.id);
  expect(result).toEqual({ id: '1', text: dto.text, userId: mockUser.id });
  expect(mockService.update).toHaveBeenCalledWith('1', body, mockUser.id);
});


  it('remove: deve remover um comentário', async () => {
    const result = await controller.remove('1', mockUser.id, mockUser.role);
    expect(result).toEqual({ id: '1' });
    expect(mockService.remove).toHaveBeenCalledWith('1', mockUser.id, mockUser.role);
  });
});
