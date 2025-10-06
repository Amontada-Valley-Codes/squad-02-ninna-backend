import { Controller, Post, Get, Put, Delete, Param, Body, Query } from '@nestjs/common';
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
import { PaginatedChallengesDto } from './dto/ChallengeResponseDto';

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


    @Get()
    @Auth('COMMON', 'EVALUATOR', 'MANAGER')
    @ApiOperation({ summary: 'Lista todos os desafios internos visíveis à empresa com paginação' })
    @ApiQuery({ name: 'page', required: false, type: Number, description: 'Número da página', example: 1 })
    @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Quantidade de itens por página', example: 10 })
    @ApiResponse({
        status: 200,
        description: 'Lista de desafios públicos paginada',
        type: PaginatedChallengesDto,
    })
    findAllInternalPagination(
        @User('companyId') companyId: string,
        @Query('page') page: number,
        @Query('limit') limit: number,
    ) {
        return this.svc.findAllInternalPagination(companyId, page, limit);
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


    @Get('status')
    @Auth('COMMON', 'EVALUATOR', 'MANAGER')
    @ApiOperation({ summary: 'Lista desafios filtrando por status (funil)' })
    @ApiQuery({ name: 'status', required: false, enum: FunnelStage, description: 'Etapa do funil' })
    @ApiResponse({
        status: 200,
        description: 'Lista de desafios filtrada por status',
        type: [ChallengeResponseDto],
    })
    AllStatus(@Query('status') status: FunnelStage, @User('companyId') companyId: string) {
        return this.svc.AllStatusInternal(status, companyId);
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
    @ApiOperation({ summary: 'Atualiza o status (funil) de um desafio' })
    @ApiParam({ name: 'id', type: String, description: 'ID do desafio' })
    @ApiQuery({ name: 'status', required: true, enum: FunnelStage, description: 'Novo status do funil' })
    @ApiResponse({ status: 200, description: 'Status atualizado com sucesso' })
    @ApiResponse({ status: 403, description: 'Sem permissão para alterar status' })
    @ApiResponse({ status: 404, description: 'Desafio não encontrado' })
    updateStatus(@Param('id') id: string, @Query('status') status: FunnelStage, @User('companyId') companyId: string) {
        return this.svc.updateStatusInternal(id, status, companyId);
    }
}
