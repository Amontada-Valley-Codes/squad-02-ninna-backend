import { Test, TestingModule } from '@nestjs/testing';
import { IdeaCommentService } from '../idea-comment.service';

describe('IdeaCommentService', () => {
  let service: IdeaCommentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IdeaCommentService],
    }).compile();

    service = module.get<IdeaCommentService>(IdeaCommentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
