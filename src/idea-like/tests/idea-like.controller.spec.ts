import { Test, TestingModule } from '@nestjs/testing';
import { IdeaLikeController } from '../idea-like.controller';
import { IdeaLikeService } from '../idea-like.service';

describe('IdeaLikeController Unit Tests', () => {
  let controller: IdeaLikeController;
  let service: IdeaLikeService;

  const mockUser = { id: 'userId', role: 'COMMON' };

  const mockService = {
    like: jest.fn().mockImplementation((ideaId: string, userId: string) => ({
      ideaId,
      userId,
      liked: true,
    })),
    unlike: jest.fn().mockImplementation((ideaId: string, userId: string) => ({
      ideaId,
      userId,
      liked: false,
    })),
    count: jest.fn().mockImplementation((ideaId: string) => ({
      ideaId,
      count: 5,
    })),
  };

  beforeEach(() => {
    service = mockService as any;
    controller = new IdeaLikeController(service);
  });

  it('Controller deve estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('like: deve curtir uma ideia', async () => {
    const result = await controller.like('1', mockUser.id);
    expect(result).toEqual({ ideaId: '1', userId: mockUser.id, liked: true });
    expect(mockService.like).toHaveBeenCalledWith('1', mockUser.id);
  });

  it('unlike: deve remover a curtida de uma ideia', async () => {
    const result = await controller.unlike('1', mockUser.id);
    expect(result).toEqual({ ideaId: '1', userId: mockUser.id, liked: false });
    expect(mockService.unlike).toHaveBeenCalledWith('1', mockUser.id);
  });

  it('count: deve retornar o total de curtidas de uma ideia', async () => {
    const result = await controller.count('1');
    expect(result).toEqual({ ideaId: '1', count: 5 });
    expect(mockService.count).toHaveBeenCalledWith('1');
  });
});
