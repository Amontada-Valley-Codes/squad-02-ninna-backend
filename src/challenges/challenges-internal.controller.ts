import {
  Controller, Post, Get, Put, Delete, Param, Body, Query,
  Patch
} from '@nestjs/common';
import {
  ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody, ApiQuery
} from '@nestjs/swagger';
import { ChallengesService } from './challenges.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { UpdateChallengeDto } from './dto/update-challenge.dto';
import { ChallengeResponseDto } from './dto/challenge-response.dto';
import { ChallengeResponsePrivateDto } from './dto/challengeResponsePrivat.dto';
import { ChallengeStatus, FunnelStage } from '@prisma/client';
import { Auth, User } from 'src/auth/guard/auth.decorator';
import { UpdateVisibilityDto } from './dto/update-visibility.dto';

@ApiTags('Internal/Challenges')
@Controller('internal/challenges')
export class InternalChallengesController {
  constructor(private readonly svc: ChallengesService) { }

  // -----------------------------------------------------------
  // 📘 Criação de desafio
  // -----------------------------------------------------------
  @Post()
  @Auth('COMMON', 'EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Cria um novo desafio para a empresa autenticada' })
  @ApiBody({ type: CreateChallengeDto })
  @ApiResponse({ status: 201, description: 'Desafio criado com sucesso', type: ChallengeResponseDto })
  create(
    @Body() dto: CreateChallengeDto,
    @User('companyId') companyId: string,
    @User('sub') userId: string,
  ) {
    return this.svc.create(dto, companyId, userId);
  }

  // -----------------------------------------------------------
  // 🔍 Buscar desafios por nome
  // -----------------------------------------------------------
  @Get('search')
  @Auth('EVALUATOR', 'MANAGER', 'COMMON')
  @ApiOperation({
    summary: 'Busca desafios internos pelo nome',
    description: 'Retorna todos os desafios internos da empresa cujo nome contenha o termo informado',
  })
  @ApiQuery({ name: 'name', required: true, description: 'Parte do nome do desafio (mínimo 3 letras)' })
  @ApiResponse({ status: 200, description: 'Desafios encontrados', type: [ChallengeResponsePrivateDto] })
  async searchByName(
    @Query('name') name: string,
    @User('companyId') companyId: string,
  ) {
    const challenges = await this.svc.findInternalChallengesByName(companyId, name);
    return challenges.length ? challenges : { message: 'Nenhum desafio encontrado para este nome.' };
  }

  // -----------------------------------------------------------
  // 🏢 Listar desafios por empresa e visibilidade
  // -----------------------------------------------------------
  @Get()
  @Auth('EVALUATOR', 'MANAGER', 'COMMON')
  @ApiOperation({
    summary: 'Lista desafios da empresa autenticada',
    description: 'Retorna desafios com visibilidade INTERNAL, PUBLIC ou ambos (ALL)',
  })
  @ApiQuery({
    name: 'visibility',
    required: false,
    enum: ['INTERNAL', 'PUBLIC', 'ALL'],
    description: 'Filtra por tipo de visibilidade (padrão: ALL)',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Número da página (padrão: 1)',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Quantidade de itens por página (padrão: 10)',
    example: 10,
  })
  @ApiResponse({ status: 200, description: 'Lista de desafios retornada', type: [ChallengeResponsePrivateDto] })
  async getChallenges(
    @User('companyId') companyId: string,
    @Query('visibility') visibility: 'INTERNAL' | 'PUBLIC' | 'ALL',
    @Query('page') page: number,
    @Query('limit') limit: number,
  ) {
    const { data: challenges, total } = await this.svc.findChallenges(
      companyId,
      visibility,
      page,
      limit,
    );

    return {
      challenges,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }



  // -----------------------------------------------------------
  // 🎯 Filtrar por status e etapa do funil
  // -----------------------------------------------------------
  @Get('filter')
  @Auth('COMMON', 'EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Filtra desafios pelo status e/ou etapa do funil' })
  @ApiQuery({ name: 'status', required: false, enum: ChallengeStatus })
  @ApiQuery({ name: 'funnelStage', required: false, enum: FunnelStage })
  @ApiResponse({ status: 200, description: 'Lista filtrada de desafios', type: [ChallengeResponseDto] })
  allStatus(
    @Query('status') status: ChallengeStatus,
    @Query('funnelStage') funnelStage: FunnelStage,
    @User('companyId') companyId: string,
  ) {
    return this.svc.allStatusInternal(status, funnelStage, companyId);
  }

  // -----------------------------------------------------------
  // 🔎 Obter desafio por ID
  // -----------------------------------------------------------
  @Get(':id')
  @Auth('COMMON', 'EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Obtém detalhes de um desafio interno pelo ID' })
  @ApiParam({ name: 'id', description: 'ID do desafio' })
  @ApiResponse({ status: 200, description: 'Desafio encontrado', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
  findOne(
    @Param('id') id: string,
    @User('companyId') companyId: string,
  ) {
    return this.svc.findOneInternal(id, companyId);
  }

  // -----------------------------------------------------------
  // ✏️ Atualizar desafio
  // -----------------------------------------------------------
  @Put(':id')
  @Auth('EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Atualiza um desafio existente' })
  @ApiParam({ name: 'id', description: 'ID do desafio' })
  @ApiBody({ type: UpdateChallengeDto })
  @ApiResponse({ status: 200, description: 'Desafio atualizado com sucesso', type: ChallengeResponseDto })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateChallengeDto,
    @User('companyId') companyId: string,
  ) {
    return this.svc.updateInternal(id, dto, companyId);
  }

  // -----------------------------------------------------------
  // ⚙️ Atualizar status (etapa do funil)
  // -----------------------------------------------------------
  @Put(':id/status')
  @Auth('EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Atualiza a etapa do funil de um desafio' })
  @ApiParam({ name: 'id', description: 'ID do desafio' })
  @ApiQuery({ name: 'funnelStage', required: true, enum: FunnelStage })
  @ApiResponse({ status: 200, description: 'Etapa do funil atualizada' })
  updateStatus(
    @Param('id') id: string,
    @Query('funnelStage') funnelStage: FunnelStage,
    @User('companyId') companyId: string,
  ) {
    return this.svc.updateStatusInternal(id, funnelStage, companyId);
  }

  // -----------------------------------------------------------
  // 🗑️ Remover desafio
  // -----------------------------------------------------------
  @Delete(':id')
  @Auth('MANAGER')
  @ApiOperation({ summary: 'Remove um desafio da empresa (somente MANAGER)' })
  @ApiParam({ name: 'id', description: 'ID do desafio' })
  @ApiResponse({ status: 200, description: 'Desafio removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
  remove(
    @Param('id') id: string,
    @User('companyId') companyId: string,
  ) {
    return this.svc.removeInternal(id, companyId);
  }

  /**
 * Atualiza a visibilidade de um desafio
 * @param challengeId ID do desafio
 * @param body Objeto com o novo valor de visibilidade
 * @returns Desafio atualizado
 */
  @Patch(':challengeId/visibility')
  @Auth('MANAGER')
  @ApiOperation({ summary: 'Atualiza a visibilidade de um desafio' })
  @ApiParam({ name: 'challengeId', description: 'ID do desafio' })
  @ApiBody({ type: UpdateVisibilityDto })
  @ApiResponse({ status: 200, description: 'Desafio atualizado com sucesso' })
  @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
  async updateVisibility(
    @Param('challengeId') challengeId: string,
    @Body() body: UpdateVisibilityDto
  ) {
    const updatedChallenge = await this.svc.updateVisibility(
      challengeId,
      body.visibility
    );
    return updatedChallenge;
  }
}
