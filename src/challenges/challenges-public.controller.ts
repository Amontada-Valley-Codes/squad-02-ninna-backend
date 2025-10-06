import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { ChallengesService } from './challenges.service';
import { ChallengeResponseDto } from './dto/challenge-response.dto';

@ApiTags('public/challenges')
@Controller('public/challenges')
export class PublicChallengesController {
    constructor(private svc: ChallengesService) { }

    @Get()
    @ApiOperation({ summary: 'Lista todos os desafios públicos disponíveis' })
    @ApiResponse({
        status: 200,
        description: 'Lista de desafios públicos',
        type: [ChallengeResponseDto],
    })
    findAll() {
        return this.svc.findAllPublic();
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
