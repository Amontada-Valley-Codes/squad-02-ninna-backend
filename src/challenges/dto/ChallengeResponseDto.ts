import { ApiProperty } from '@nestjs/swagger';
import { ChallengeResponseDto } from './challenge-response.dto';

export class PaginatedChallengesDto {
  @ApiProperty({
    type: [ChallengeResponseDto],
    description: 'Array com os desafios retornados na página atual',
  })
  data: ChallengeResponseDto[];

  @ApiProperty({
    description: 'Número total de desafios disponíveis',
    example: 125,
  })
  total: number;

  @ApiProperty({
    description: 'Número da página atual',
    example: 1,
  })
  page: number;

  @ApiProperty({
    description: 'Quantidade de itens retornados por página',
    example: 10,
  })
  limit: number;
}

