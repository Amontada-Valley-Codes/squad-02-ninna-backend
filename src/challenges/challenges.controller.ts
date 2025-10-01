import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  Delete,
  Query,
} from '@nestjs/common';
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
import { FunnelStage } from '@prisma/client';
import { Auth, User } from 'src/auth/guard/auth.decorator';

@ApiTags('challenges')
@Controller('challenges')
export class ChallengesController {
  constructor(private svc: ChallengesService) {}

  // 🟢 Criar desafio
  @Post()
  @Auth('COMMON', 'EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Cria um novo desafio' })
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

  // 🟡 Filtrar desafios por status
  @Get('status')
  @Auth('COMMON', 'EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Lista desafios filtrando por status' })
  @ApiQuery({ name: 'status', required: false, enum: FunnelStage })
  @ApiResponse({
    status: 200,
    description: 'Lista de desafios filtrada por status',
    type: [ChallengeResponseDto],
  })
  AllStatus(@Query('status') status: FunnelStage, @User() user) {
    return this.svc.AllStatus(status, user);
  }

  // 🔵 Listar todos
  @Get()
  @Auth('COMMON', 'EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Lista todos os desafios visíveis ao usuário' })
  @ApiResponse({
    status: 200,
    description: 'Lista de desafios acessíveis',
    type: [ChallengeResponseDto],
  })
  findAll(@User() user) {
    return this.svc.findAll(user);
  }

  // 🟣 Buscar desafio por ID
  @Get(':id')
  @Auth('COMMON', 'EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Obtém um desafio por ID (respeitando visibilidade)' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({
    status: 200,
    description: 'Desafio encontrado!',
    type: ChallengeResponseDto,
  })
  @ApiResponse({ status: 403, description: 'Acesso negado ao desafio interno' })
  @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
  findOne(@Param('id') id: string, @User() user) {
    return this.svc.findOne(id, user);
  }

  // 🧩 Atualizar desafio
  @Put(':id')
  @Auth('EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Atualiza um desafio existente (mesma empresa)' })
  @ApiParam({ name: 'id', type: String })
  @ApiBody({ type: UpdateChallengeDto })
  @ApiResponse({
    status: 200,
    description: 'Desafio atualizado com sucesso',
    type: ChallengeResponseDto,
  })
  @ApiResponse({ status: 403, description: 'Sem permissão para editar' })
  update(
    @Param('id') id: string,
    @Body() data: UpdateChallengeDto,
    @User() user,
  ) {
    return this.svc.update(id, data, user);
  }

  // 🔴 Remover desafio
  @Delete(':id')
  @Auth('MANAGER')
  @ApiOperation({ summary: 'Remove um desafio (somente gestor da empresa)' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({
    status: 200,
    description: 'Desafio removido com sucesso',
  })
  @ApiResponse({ status: 403, description: 'Sem permissão para excluir' })
  remove(@Param('id') id: string, @User() user) {
    return this.svc.remove(id, user);
  }

  // 🧭 Atualizar status (funil)
  @Put('status/:id')
  @Auth('EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Atualiza o status (funil) de um desafio' })
  @ApiQuery({
    name: 'status',
    required: true,
    enum: FunnelStage,
    description: 'Novo status do funil',
  })
  @ApiResponse({
    status: 200,
    description: 'Status atualizado com sucesso.',
  })
  updateStatus(
    @Param('id') id: string,
    @Query('status') status: FunnelStage,
    @User() user,
  ) {
    return this.svc.updateStatus(id, status, user);
  }
}
