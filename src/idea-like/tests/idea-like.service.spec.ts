import { Test, TestingModule } from '@nestjs/testing';
import { IdeaLikeService } from '../idea-like.service';

describe('IdeaLikeService', () => {
  let service: IdeaLikeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IdeaLikeService],
    }).compile();

    service = module.get<IdeaLikeService>(IdeaLikeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
