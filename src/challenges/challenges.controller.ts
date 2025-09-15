import { Controller, Post, Body, Get, Param, Patch, Delete, Put } from '@nestjs/common';
import { ChallengesService } from './challenges.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { UpdateChallengeDto } from './dto/update-challenge.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody, ApiQuery } from '@nestjs/swagger';
import { ChallengeResponseDto } from './dto/challenge-response.dto';

@ApiTags('challenges')
@Controller('challenges')
export class ChallengesController {
  constructor(private svc: ChallengesService) {}

  @Post()
  @ApiOperation({ summary: 'Criar um novo desafio' })
  @ApiBody({ type: CreateChallengeDto })
  @ApiResponse({ status: 201, description: 'Desafio criado com sucesso', type: ChallengeResponseDto })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  create(@Body() dto: CreateChallengeDto) {
    return this.svc.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os desafios' })
  @ApiQuery({ name: 'status', required: false, enum: ['RASCUNHO', 'ATIVO', 'ENCERRADO'] })
  @ApiResponse({ status: 200, description: 'Lista de desafios', type: [ChallengeResponseDto] })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  findAll() {
    return this.svc.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter um desafio por ID' })
  @ApiParam({ name: 'id', type: String, description: 'ID do desafio' })
  @ApiResponse({ status: 200, description: 'Desafio encontrado', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  findOne(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar um desafio por ID' })
  @ApiParam({ name: 'id', type: String, description: 'ID do desafio' })
  @ApiBody({ type: UpdateChallengeDto })
  @ApiResponse({ status: 200, description: 'Desafio atualizado com sucesso', type: ChallengeResponseDto })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  update(@Param('id') id: string, @Body() data: UpdateChallengeDto) {
    return this.svc.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover um desafio por ID' })
  @ApiParam({ name: 'id', type: String, description: 'ID do desafio' })
  @ApiResponse({ status: 200, description: 'Desafio removido com sucesso', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  remove(@Param('id') id: string) {
    return this.svc.remove(id);
  }
}
