import { Controller, Get, Param, NotFoundException, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ChallengesService } from './challenges.service';
import { ChallengeResponseDto } from './dto/challenge-response.dto';
import { PaginatedChallengesDto } from './dto/ChallengeResponseDto';
import { Auth } from 'src/auth/guard/auth.decorator';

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

    @Get('/company/challenges')
    // @Auth('MANAGER', 'COMMON', 'EVALUATOR')
    @ApiOperation({
        summary: 'Listar todos os desafios públicos',
        description: 'Retorna todos os desafios com visibilidade PUBLIC, de todas as empresas.',
    })
    @ApiResponse({
        status: 200,
        description: 'Lista de desafios públicos retornada com sucesso.',
        type: [ChallengeResponseDto],
    })
    @ApiResponse({
        status: 401,
        description: 'Não autorizado. Token inválido ou ausente.',
    })
    async getPublicChallenges() {
        return this.svc.findAllPublicChallenges();
    }

    @Get('public/name/challenges')
    @ApiResponse({
        status: 200,
        description: 'Lista de desafios públicos retornada com sucesso.',
        type: [ChallengeResponseDto],
    })
    @ApiOperation({
        summary: 'Lista desafios públicos por nome',
        description: 'Retorna todos os desafios com aquele nome',
    })
    @ApiQuery({
        name: 'name',
        required: false,
        description: 'Filtrar desafios públicos pelo nome',
    })
    async getPublicChallengesByName(@Query('name') name?: string) {
        const challenges = await this.svc.findPublicChallengesByName(name);

        if (!challenges || challenges.length === 0) {
            return { message: 'Nenhum desafio público encontrado com esse nome' };
        }

        return challenges;
    }
}
