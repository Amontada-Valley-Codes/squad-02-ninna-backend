import { Controller, Post, Get, Body, Param, Put, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { IdeaCommentService } from './idea-comment.service';
import { CreateIdeaCommentDto } from './dto/create-idea-comment.dto';
import { UpdateIdeaCommentDto } from './dto/update-idea-comment.dto';
import { Auth, User } from 'src/auth/guard/auth.decorator';

@ApiTags('idea-comments')
@Controller('idea-comments')
export class IdeaCommentController {
  constructor(private readonly commentService: IdeaCommentService) {}

  @Post()
  @Auth('COMMON', 'MANAGER', 'EVALUATOR')
  @ApiOperation({ summary: 'Cria um comentário em uma ideia' })
  async create(
    @Body() dto: CreateIdeaCommentDto,
    @User('sub') userId: string,
  ) {
    return this.commentService.create(dto, userId);
  }

  @Get('idea/:ideaId')
  @Auth('COMMON', 'MANAGER', 'EVALUATOR')
  @ApiOperation({ summary: 'Lista comentários de uma ideia' })
  @ApiParam({ name: 'ideaId', description: 'ID da ideia' })
  async findByIdea(@Param('ideaId') ideaId: string) {
    return this.commentService.findByIdea(ideaId);
  }

  @Put(':id')
  @Auth('COMMON', 'MANAGER')
  @ApiOperation({ summary: 'Atualiza um comentário' })
  @ApiParam({ name: 'id', description: 'ID do comentário' })
  @ApiResponse({ status: 200, description: 'Comentário atualizado com sucesso' })
  @ApiResponse({ status: 403, description: 'Proibido: comentário não pertence ao usuário' })
  @ApiResponse({ status: 404, description: 'Comentário não encontrado' })
  async update(
    @Param('id') commentId: string,
    @Body() dto: UpdateIdeaCommentDto,
    @User('sub') userId: string,
  ) {
    return this.commentService.update(commentId, dto, userId);
  }

  @Delete(':id')
  @Auth('COMMON', 'MANAGER')
  @ApiOperation({ summary: 'Remove um comentário' })
  @ApiParam({ name: 'id', description: 'ID do comentário' })
  @ApiResponse({ status: 200, description: 'Comentário removido com sucesso' })
  @ApiResponse({ status: 403, description: 'Proibido: comentário não pertence ao usuário ou sem permissão' })
  @ApiResponse({ status: 404, description: 'Comentário não encontrado' })
  async remove(
    @Param('id') commentId: string,
    @User('sub') userId: string,
    @User('role') role: string,
  ) {
    return this.commentService.remove(commentId, userId, role);
  }
}
