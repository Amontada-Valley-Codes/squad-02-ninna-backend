import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { IdeaCommentService } from './idea-comment.service';
import { CreateIdeaCommentDto } from './dto/create-idea-comment.dto';
import { Auth } from 'src/auth/guard/auth.decorator';
import { User } from 'src/auth/guard/auth.decorator';

@ApiTags('idea-comments')
@Controller('idea-comments')
export class IdeaCommentController {
  constructor(private readonly commentService: IdeaCommentService) { }

  @Post()
  @Auth('COMMON', 'MANAGER', 'EVALUATOR')
  @ApiOperation({ summary: 'Cria um comentário em uma ideia' })
  async create(
    @Body() dto: CreateIdeaCommentDto,
    @User('sub') userId: string,
  ) {
    console.log(userId);

    return this.commentService.create(dto, userId);
  }

  @Get('idea/:ideaId')
  @ApiOperation({ summary: 'Lista comentários de uma ideia' })
  async findByIdea(@Param('ideaId') ideaId: string) {
    return this.commentService.findByIdea(ideaId);
  }
}
