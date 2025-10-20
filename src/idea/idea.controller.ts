import { Controller, Post, Get, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { IdeaService } from './idea.service';
import { CreateIdeaDto } from './dto/create-idea.dto';
import { Auth, User } from 'src/auth/guard/auth.decorator';
import { UpdateIdeaBodyDto } from './dto/update-idea-body.dto';
import { IdeaRankingResponseDto } from './dto/idea-ranking-response.dto';

@ApiTags('ideas')
@Controller('ideas')
export class IdeaController {
  constructor(private readonly ideaService: IdeaService) { }

  @Post()
  @Auth('COMMON', 'MANAGER', 'EVALUATOR')
  @ApiResponse({
    status: 201,
    description: 'Ideia criada com sucesso.',
    type: CreateIdeaDto,
  })
  @ApiOperation({ summary: 'Cria uma nova ideia para um desafio' })
  async create(
    @Body() dto: CreateIdeaDto,
    @User('sub') userId: string,
    @User('companyId') companyId: string,
  ) {
    return this.ideaService.create(dto, userId, companyId);
  }

  @Get('challenge/:challengeId')
  @Auth('COMMON', 'MANAGER', 'EVALUATOR')
  @ApiResponse({
    status: 200,
    description: 'Ideias listadas com sucesso.',
    type: CreateIdeaDto,
  })
  @ApiOperation({ summary: 'Lista todas as ideias de um desafio' })
  async findByChallenge(@Param('challengeId') challengeId: string) {
    return this.ideaService.findByChallenge(challengeId);
  }

  @Put(':id')
  @Auth('COMMON', 'MANAGER', 'EVALUATOR')
  @ApiOperation({ summary: 'Atualiza uma ideia existente' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateIdeaBodyDto,
    @User('sub') userId: string,
  ) {
    return this.ideaService.update(id, dto, userId);
  }

  @Delete(':id')
  @Auth('COMMON', 'MANAGER', 'EVALUATOR')
  @ApiResponse({
    status: 200,
    description: 'Ideia removida com sucesso.',
    type: CreateIdeaDto,
  })
  @ApiOperation({ summary: 'Remove uma ideia' })
  async remove(
    @Param('id') id: string,
    @User('sub') userId: string,
    @User('role') role: string,
  ) {

    return this.ideaService.remove(id, userId, role);
  }

  @Get('top')
  @ApiOperation({ summary: 'Retorna as ideias mais curtidas e comentadas (ranking)' })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Número máximo de ideias retornadas (padrão: 10)',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista das ideias mais populares ordenadas por curtidas e comentários',
    type: [IdeaRankingResponseDto],
  })
  async getTopIdeas(@Query('limit') limit?: number) {
    return this.ideaService.getTopIdeas(limit ?? 10);
  }
}
