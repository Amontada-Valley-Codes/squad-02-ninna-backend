import { Test, TestingModule } from '@nestjs/testing';
import { IdeaLikeController } from '../idea-like.controller';
import { IdeaLikeService } from '../idea-like.service';

describe('IdeaLikeController', () => {
  let controller: IdeaLikeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IdeaLikeController],
      providers: [IdeaLikeService],
    }).compile();

    controller = module.get<IdeaLikeController>(IdeaLikeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
