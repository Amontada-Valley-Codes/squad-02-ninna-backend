// dto/company-summary.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class CompanySummaryDto {
  @ApiProperty({ description: 'Nome da empresa cadastrada', example: 'Empresa XYZ' })
  name: string;

  @ApiProperty({ description: 'Total de usuários da empresa', example: 12 })
  totalUsers: number;

  @ApiProperty({ description: 'Quantidade de desafios ativos', example: 3 })
  activeChallenges: number;

  @ApiProperty({ description: 'Quantidade de desafios concluídos ou já triados', example: 5 })
  completedChallenges: number;
}
