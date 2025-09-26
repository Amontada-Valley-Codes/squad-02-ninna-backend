import { Controller, Post, Body, Get, Param, Put, Delete, Query, Patch } from '@nestjs/common';
import { ChallengesService } from './challenges.service';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { UpdateChallengeDto } from './dto/update-challenge.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody, ApiQuery } from '@nestjs/swagger';
import { ChallengeResponseDto } from './dto/challenge-response.dto';
import { FunnelStage } from '@prisma/client';
import { Auth, User } from 'src/auth/guard/auth.decorator';

@ApiTags('challenges')
@Controller('challenges')
export class ChallengesController {
  constructor(private svc: ChallengesService) {}

  @Post()
  @Auth('COMMON','EVALUATOR','MANAGER')
  @ApiOperation({ summary: 'Criar um novo desafio' })
  @ApiBody({ type: CreateChallengeDto })
  @ApiResponse({ status: 201, description: 'Desafio criado com sucesso!', type: ChallengeResponseDto })
  @ApiResponse({ status: 400, description: "Dados inválidos!" })
  create(
    @Body() dto: CreateChallengeDto,
    @User('companyId') companyId: string, // ID da empresa
    @User('sub') userId: string        // ID do usuário que está criando
  ) {
    return this.svc.create(dto, companyId, userId);
  }

  @Get('status')
  @Auth('COMMON','EVALUATOR','MANAGER')
  @ApiOperation({ summary: 'Listar todos os desafios' })
  @ApiQuery({ name: 'status', required: false, enum: FunnelStage })
  @ApiResponse({ status: 200, description: 'Lista de desafios', type: [ChallengeResponseDto] })
  @ApiResponse({ status: 404, description: "Nenhum desafio encontrado." })
  AllStatus(@Query('status') status?: string) {
    return this.svc.AllStatus(status);
  }

  @Get()
  @Auth('COMMON','EVALUATOR','MANAGER')
  @ApiOperation({ summary: 'Listar todos os desafios' })
  @ApiResponse({ status: 200, description: 'Lista de desafios', type: [ChallengeResponseDto] })
  @ApiResponse({ status: 404, description: "Nenhum desafio encontrado." })
  findAll() {
    return this.svc.findAll();
  }

  @Get(':id')
  @Auth('COMMON','EVALUATOR','MANAGER')
  @ApiOperation({ summary: 'Obter um desafio por ID' })
  @ApiParam({ name: 'id', type: String, description: 'ID do desafio' })
  @ApiResponse({ status: 200, description: 'Desafio encontrado!', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: "Desafio não encontrado!" })
  findOne(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Put(':id')
  @Auth('COMMON','EVALUATOR','MANAGER')
  @ApiOperation({ summary: 'Atualizar um desafio por ID' })
  @ApiParam({ name: 'id', type: String, description: 'ID do desafio' })
  @ApiBody({ type: UpdateChallengeDto })
  @ApiResponse({ status: 200, description: 'Desafio atualizado com sucesso!', type: ChallengeResponseDto })
  @ApiResponse({ status: 400, description: "Dados inválidos!" })
  @ApiResponse({ status: 404, description: "Desafio não encontrado!" })
  update(@Param('id') id: string, @Body() data: UpdateChallengeDto) {
    return this.svc.update(id, data);
  }

  @Delete(':id')
  @Auth('COMMON','EVALUATOR','MANAGER')
  @ApiOperation({ summary: 'Remover um desafio por ID' })
  @ApiParam({ name: 'id', type: String, description: 'ID do desafio' })
  @ApiResponse({ status: 200, description: 'Desafio removido com sucesso!', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: "Desafio não encontrado!" })
  remove(@Param('id') id: string) {
    return this.svc.remove(id);
  }

  @Put('status/:id')
  @Auth('EVALUATOR', 'MANAGER') // Somente avaliadores e gestores
  @ApiOperation({ summary: 'Update the funnel stage of a challenge' })
  @ApiQuery({
    name: 'status',
    required: true,
    enum: FunnelStage,
    description: 'New funnel stage for the challenge',
  })
  @ApiResponse({ status: 200, description: 'Challenge status updated successfully.' })
  @ApiResponse({ status: 403, description: 'Forbidden. User does not have permission.' })
  @ApiResponse({ status: 404, description: 'Challenge not found.' })
  updateStatus(
    @Param('id') id: string,
    @Query('status') status: FunnelStage, // força o enum correto
  ) {
    return this.svc.updadeStatus(id, status);
  }
}
