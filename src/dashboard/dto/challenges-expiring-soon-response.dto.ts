import { ApiProperty } from '@nestjs/swagger';

export class ChallengeExpiringSoonItemDto {
    @ApiProperty({
        example: 'Desafio de Inovação Sustentável',
        description: 'Nome do desafio',
    })
    name: string;

    @ApiProperty({
        example: '2025-11-03T00:00:00.000Z',
        description: 'Data de término do desafio (endDate)',
    })
    endDate: Date;

    @ApiProperty({
        example: 'ACTIVE',
        description: 'Status atual do desafio',
    })
    status: string;
}

export class ChallengeExpiringSoonResponseDto {
    @ApiProperty({
        example: 2,
        description: 'Número total de desafios encontrados',
    })
    total: number;

    @ApiProperty({
        example: 1,
        description: 'Número da página atual',
    })
    page: number;

    @ApiProperty({
        example: 10,
        description: 'Limite de registros por página',
    })
    limit: number;

    @ApiProperty({
        type: [ChallengeExpiringSoonItemDto],
        description: 'Lista dos desafios que expiram em até 7 dias',
    })
    data: ChallengeExpiringSoonItemDto[];
}
