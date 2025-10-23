import { Controller, Get, Param, Query, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ChallengesService } from './challenges.service';
import { ChallengeResponseDto } from './dto/challenge-response.dto';
import { PaginatedChallengesDto } from './dto/ChallengeResponseDto';

@ApiTags('Public/Challenges')
@Controller('public/challenges')
export class PublicChallengesController {
    constructor(private readonly svc: ChallengesService) { }

    // -----------------------------------------------------------
    // 📄 Listar todos os desafios públicos com paginação
    // -----------------------------------------------------------
    @Get()
    @ApiOperation({ summary: 'Lista desafios públicos com paginação' })
    @ApiQuery({ name: 'page', required: false, type: Number, description: 'Número da página', example: 1 })
    @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Itens por página', example: 10 })
    @ApiResponse({ status: 200, description: 'Lista de desafios públicos paginada', type: PaginatedChallengesDto })
    findAllPublicPagination(
        @Query('page') page: number,
        @Query('limit') limit: number,
    ) {
        return this.svc.findAllPublicPagination(page, limit);
    }

    // -----------------------------------------------------------
    // 🔎 Obter desafio público por ID
    // -----------------------------------------------------------
    @Get(':id')
    @ApiOperation({ summary: 'Obtém um desafio público pelo ID' })
    @ApiParam({ name: 'id', type: String, description: 'ID do desafio público' })
    @ApiResponse({ status: 200, description: 'Desafio público encontrado', type: ChallengeResponseDto })
    @ApiResponse({ status: 404, description: 'Desafio público não encontrado' })
    async findOne(@Param('id') id: string) {
        const challenge = await this.svc.findOnePublic(id);
        if (!challenge) throw new NotFoundException('Desafio público não encontrado');
        return challenge;
    }

    // -----------------------------------------------------------
    // 🏢 Listar todos os desafios públicos de todas as empresas
    // -----------------------------------------------------------
    // @Get('all')
    // @ApiOperation({
    //     summary: 'Lista todos os desafios públicos com paginação',
    //     description: 'Retorna todos os desafios com visibilidade PUBLIC, paginados',
    // })
    // @ApiQuery({ name: 'page', required: false, type: Number, description: 'Número da página', example: 1 })
    // @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Quantidade de itens por página', example: 10 })
    // @ApiResponse({
    //     status: 200,
    //     description: 'Lista de desafios públicos retornada com sucesso',
    //     type: [ChallengeResponseDto],
    // })
    // async getAllPublicChallenges(
    //     @Query('page') page: number,
    //     @Query('limit') limit: number,
    // ) {
    //     return this.svc.findAllPublicChallengesPagination(page, limit);
    // }


    // -----------------------------------------------------------
    // 🔍 Buscar desafios públicos por nome
    // -----------------------------------------------------------
    @Get('search')
    @ApiOperation({ summary: 'Busca desafios públicos pelo nome' })
    @ApiQuery({ name: 'name', required: true, description: 'Filtrar desafios pelo nome (pelo menos 3 letras)' })
    @ApiResponse({ status: 200, description: 'Desafios encontrados', type: [ChallengeResponseDto] })
    async getPublicChallengesByName(@Query('name') name: string) {
        const challenges = await this.svc.findPublicChallengesByName(name);
        return challenges.length ? challenges : { message: 'Nenhum desafio público encontrado para este nome.' };
    }
}
