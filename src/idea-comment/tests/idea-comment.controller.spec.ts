import { Test, TestingModule } from '@nestjs/testing';
import { IdeaCommentController } from '../idea-comment.controller';
import { IdeaCommentService } from '../idea-comment.service';

describe('IdeaCommentController', () => {
  let controller: IdeaCommentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IdeaCommentController],
      providers: [IdeaCommentService],
    }).compile();

    controller = module.get<IdeaCommentController>(IdeaCommentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
