import { Controller, Post, Delete, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { IdeaLikeService } from './idea-like.service';
import { Auth } from 'src/auth/guard/auth.decorator';
import { User } from 'src/auth/guard/auth.decorator';
import { LikeResponseDto } from './dto/like-response.dto';
import { LikeCountResponseDto } from './dto/like-count-response.dto';

@ApiTags('idea-likes')
@Controller('idea-likes')
export class IdeaLikeController {
  constructor(private readonly likeService: IdeaLikeService) { }

  @Post(':ideaId')
  @Auth('COMMON', 'MANAGER')
  @ApiResponse({
    status: 200,
    description: 'Ideia curtida com sucesso.',
    type: LikeResponseDto
  })
  @ApiOperation({ summary: 'Curte uma ideia' })
  async like(@Param('ideaId') ideaId: string, @User('sub') userId: string) {
    return this.likeService.like(ideaId, userId);
  }

  @Delete(':ideaId')
  @Auth('COMMON', 'MANAGER')
  @ApiResponse({
    status: 200,
    description: 'Curtida removida com sucesso.',
    type: LikeResponseDto
  })
  @ApiOperation({ summary: 'Remove a curtida de uma ideia' })
  async unlike(@Param('ideaId') ideaId: string, @User('sub') userId: string) {
    return this.likeService.unlike(ideaId, userId);
  }

  @Get(':ideaId/count')
  @ApiResponse({
    status: 200,
    description: 'Total de curtidas retornado com sucesso.',
    type: LikeCountResponseDto
  })
  @ApiOperation({ summary: 'Conta o total de curtidas de uma ideia' })
  async count(@Param('ideaId') ideaId: string) {
    return this.likeService.count(ideaId);
  }

  @Get(':ideaId/status')
  @Auth('COMMON', 'MANAGER')
  @ApiResponse({
    status: 200,
    description: 'Status de curtida retornado com sucesso.',
    type: LikeResponseDto
  })
  @ApiOperation({ summary: 'Verifica se o usuário curtiu uma ideia' })
  async hasLiked(
    @Param('ideaId') ideaId: string,
    @User('sub') userId: string,
  ) {
    return this.likeService.hasLiked(ideaId, userId);
  }
}
