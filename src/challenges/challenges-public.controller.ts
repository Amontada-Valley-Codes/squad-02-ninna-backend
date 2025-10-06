import { Controller, Get, Param, NotFoundException, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ChallengesService } from './challenges.service';
import { ChallengeResponseDto } from './dto/challenge-response.dto';
import { PaginatedChallengesDto } from './dto/ChallengeResponseDto';

@ApiTags('public/challenges')
@Controller('public/challenges')
export class PublicChallengesController {
    constructor(private svc: ChallengesService) { }


    @Get()
    @ApiOperation({ summary: 'Lista todos os desafios públicos com paginação' })
    @ApiQuery({ name: 'page', required: false, type: Number, description: 'Número da página', example: 1 })
    @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Quantidade de itens por página', example: 10 })
    @ApiResponse({
        status: 200,
        description: 'Lista de desafios públicos paginada',
        type: PaginatedChallengesDto,
    })
    findAllPublicPagination(
        @Query('page') page: number,
        @Query('limit') limit: number,
    ) {
        return this.svc.findAllPublicPagination(page, limit);
    }


    @Get(':id')
    @ApiOperation({ summary: 'Obtém um desafio público pelo ID' })
    @ApiParam({ name: 'id', type: String, description: 'ID do desafio público' })
    @ApiResponse({
        status: 200,
        description: 'Desafio público encontrado',
        type: ChallengeResponseDto,
    })
    @ApiResponse({ status: 404, description: 'Desafio público não encontrado' })
    async findOne(@Param('id') id: string) {
        const challenge = await this.svc.findOnePublic(id);
        if (!challenge) throw new NotFoundException('Desafio público não encontrado');
        return challenge;
    }
}
