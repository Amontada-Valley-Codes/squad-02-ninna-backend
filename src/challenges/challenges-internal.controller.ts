import { Controller, Post, Get, Put, Delete, Param, Body, Query, Req } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';
import { ChallengesService } from './challenges.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { UpdateChallengeDto } from './dto/update-challenge.dto';
import { ChallengeResponseDto } from './dto/challenge-response.dto';
import { ChallengeStatus, FunnelStage } from '@prisma/client';
import { Auth, User } from 'src/auth/guard/auth.decorator';
import { PaginatedChallengesDto } from './dto/ChallengeResponseDto';
import { ChallengeResponsePrivateDto } from './dto/challengeResponsePrivat.dto';

@ApiTags('Internal/challenges')
@Controller('internal/challenges')
export class InternalChallengesController {
  constructor(private svc: ChallengesService) { }

  @Post()
  @Auth('COMMON', 'EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Cria um novo desafio para a empresa' })
  @ApiBody({ type: CreateChallengeDto })
  @ApiResponse({
    status: 201,
    description: 'Desafio criado com sucesso!',
    type: ChallengeResponseDto,
  })
  create(
    @Body() dto: CreateChallengeDto,
    @User('companyId') companyId: string,
    @User('sub') userId: string,
  ) {
    return this.svc.create(dto, companyId, userId);
  }


  @Get('internal/search')
  @Auth('EVALUATOR', 'MANAGER', 'COMMON')
  @ApiResponse({
    status: 200,
    description: 'Lista de desafios internos retornada com sucesso.',
    type: [ChallengeResponsePrivateDto],
  })
  @ApiOperation({
    summary: 'Lista desafios internos por nome',
    description: 'Retorna todos os desafios com aquele nome',
  })
  @ApiQuery({
    name: 'companyId',
    required: true,
    description: 'ID da empresa para filtrar os desafios',
  })
  @ApiQuery({
    name: 'name',
    required: true,
    description: 'Pelo menos 5 letras do nome do desafio',
  })
  async getInternalChallengesByName(
    @Query('companyId') companyId: string,
    @Query('name') name: string,
  ) {
    const challenges = await this.svc.findInternalChallengesByName(companyId, name);

    if (!challenges || challenges.length === 0) {
      return { message: 'Nenhum desafio interno encontrado para esta empresa com esse nome' };
    }

    return challenges;
  }


  @Get('internal/company/challenges')
  @ApiResponse({
    status: 200,
    description: 'Lista de desafios internos retornada com sucesso.',
    type: [ChallengeResponsePrivateDto],
  })
  @ApiOperation({
    summary: 'Lista desafios por empresa e visibilidade',
    description: 'Retorna todos os desafios com visibilidade INTERNAL ou PUBLIC, de uma empresa específica.',
  })
  @Auth('EVALUATOR', 'MANAGER', 'COMMON')
  @ApiQuery({
    name: 'companyId',
    required: true,
    description: 'ID da empresa para filtrar os desafios',
  })
  @ApiQuery({
    name: 'visibility',
    required: false,
    enum: ['INTERNAL', 'PUBLIC', 'ALL'], // adiciona ALL
    description: 'Tipo de desafio: INTERNAL, PUBLIC ou ALL',
  })
  async getChallenges(
    @Query('companyId') companyId: string,
    @Query('visibility') visibility?: 'INTERNAL' | 'PUBLIC' | 'ALL', // atualiza o tipo
  ) {
    const challenges = await this.svc.findChallenges(companyId, visibility);

    if (!challenges || challenges.length === 0) {
      return { message: 'Nenhum desafio encontrado para esta empresa' };
    }

    return challenges;
  }


  @Get(':id')
  @Auth('COMMON', 'EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Obtém um desafio interno pelo ID' })
  @ApiParam({ name: 'id', type: String, description: 'ID do desafio' })
  @ApiResponse({
    status: 200,
    description: 'Desafio encontrado',
    type: ChallengeResponseDto,
  })
  @ApiResponse({ status: 403, description: 'Acesso negado ao desafio interno' })
  @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
  findOne(@Param('id') id: string, @User('companyId') companyId: string) {
    return this.svc.findOneInternal(id, companyId);
  }

  @Get('status/funnelStage')
  @Auth('COMMON', 'EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Lista desafios filtrando por status do desafio ou etapa do funil' })
  @ApiQuery({ name: 'status', required: false, enum: ChallengeStatus, description: 'Status do desafio (ACTIVE, INACTIVE, EXPIRED, PENDING)' })
  @ApiQuery({ name: 'funnelStage', required: false, enum: FunnelStage, description: 'Etapa do funil' })
  @ApiResponse({
    status: 200,
    description: 'Lista de desafios filtrada',
    type: [ChallengeResponseDto],
  })
  allStatus(
    @Query('status') status: ChallengeStatus,
    @Query('funnelStage') funnelStage: FunnelStage,
    @User('companyId') companyId: string,
  ) {

    return this.svc.allStatusInternal(status, funnelStage, companyId);
  }

  @Put(':id')
  @Auth('EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Atualiza um desafio existente da empresa' })
  @ApiParam({ name: 'id', type: String, description: 'ID do desafio' })
  @ApiBody({
    description: 'Dados para atualizar um desafio. Todos os campos são opcionais, mas pelo menos um deve ser fornecido.',
    type: UpdateChallengeDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Desafio atualizado com sucesso',
    type: ChallengeResponseDto,
  })
  @ApiResponse({ status: 403, description: 'Sem permissão para editar' })
  @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
  update(
    @Param('id') id: string,
    @Body() data: UpdateChallengeDto,
    @User('companyId') companyId: string,
  ) {
    return this.svc.updateInternal(id, data, companyId);
  }

  @Delete(':id')
  @Auth('MANAGER')
  @ApiOperation({ summary: 'Remove um desafio da empresa (somente MANAGER)' })
  @ApiParam({ name: 'id', type: String, description: 'ID do desafio' })
  @ApiResponse({ status: 200, description: 'Desafio removido com sucesso' })
  @ApiResponse({ status: 403, description: 'Sem permissão para excluir' })
  @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
  remove(@Param('id') id: string, @User('companyId') companyId: string) {
    return this.svc.removeInternal(id, companyId);
  }

  @Put('status/:id')
  @Auth('EVALUATOR', 'MANAGER')
  @ApiResponse({
    status: 200,
    description: 'Lista de desafios internos retornada com sucesso.',
    type: [ChallengeResponsePrivateDto],
  })
  @ApiOperation({ summary: 'Atualiza a etapa do funil de um desafio' })
  @ApiParam({ name: 'id', type: String, description: 'ID do desafio' })
  @ApiQuery({ name: 'funnelStage', required: false, enum: FunnelStage, description: 'Nova etapa do funil' })
  @ApiResponse({ status: 200, description: 'Etapa do funil atualizados com sucesso' })
  @ApiResponse({ status: 403, description: 'Sem permissão para alterar status' })
  @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
  updateStatus(
    @Param('id') id: string,
    @Query('funnelStage') funnelStage: FunnelStage,
    @User('companyId') companyId: string,
  ) {
    return this.svc.updateStatusInternal(id, funnelStage, companyId);
  }


}
