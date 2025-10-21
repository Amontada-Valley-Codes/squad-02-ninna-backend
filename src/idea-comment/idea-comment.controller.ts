import { Controller, Post, Get, Body, Param, Put, Delete, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { IdeaCommentService } from './idea-comment.service';
import { CreateIdeaCommentDto } from './dto/create-idea-comment.dto';
import { Auth, User } from 'src/auth/guard/auth.decorator';
import { CommentBodyDto } from './dto/update-idea-comment-body.dto';

@ApiTags('idea-comments')
@Controller('idea-comments')
export class IdeaCommentController {
  constructor(private readonly commentService: IdeaCommentService) { }

  @Post()
  @Auth('COMMON', 'MANAGER', 'EVALUATOR')
  @ApiResponse({
    status: 201,
    description: 'Comentário criado com sucesso.',
    type: CreateIdeaCommentDto
  })
  @ApiOperation({ summary: 'Cria um comentário em uma ideia' })
  async create(
    @Body() dto: CreateIdeaCommentDto,
    @User('sub') userId: string,
  ) {
    return this.commentService.create(dto, userId);
  }

  @Get('idea/:ideaId')
  @Auth('COMMON', 'MANAGER', 'EVALUATOR')
  @ApiResponse({
    status: 200,
    description: 'Comentários listados com sucesso.',
    type: [CreateIdeaCommentDto],
  })
  @ApiOperation({ summary: 'Lista comentários de uma ideia' })
  @ApiParam({ name: 'ideaId', description: 'ID da ideia' })
  @ApiQuery({ name: 'page', required: false, description: 'Número da página', example: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Quantidade de itens por página', example: 10 })
  async findByIdea(
    @Param('ideaId') ideaId: string,
    @Query('page') page: number,
    @Query('limit') limit: number,
  ) {

    return this.commentService.findByIdea(ideaId, page, limit);
  }


  @Put(':id')
  @Auth('COMMON', 'MANAGER')
  @ApiResponse({
    status: 200,
    description: 'Comentário atualizado com sucesso.',
    type: CreateIdeaCommentDto,
  })
  @ApiOperation({ summary: 'Atualiza um comentário' })
  @ApiParam({ name: 'id', description: 'ID do comentário' })
  @ApiResponse({ status: 200, description: 'Comentário atualizado com sucesso' })
  @ApiResponse({ status: 403, description: 'Proibido: comentário não pertence ao usuário' })
  @ApiResponse({ status: 404, description: 'Comentário não encontrado' })
  async update(
    @Param('id') commentId: string,
    @Body() dto: CommentBodyDto,
    @User('sub') userId: string,
  ) {
    return this.commentService.update(commentId, dto, userId);
  }

  @Delete(':id')
  @Auth('COMMON', 'MANAGER')
  @ApiResponse({
    status: 200,
    description: 'Comentário removido com sucesso.',
    type: CreateIdeaCommentDto,
  })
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
