import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString } from 'class-validator';

export class CreateChecklistDto {
  @ApiProperty({ description: 'ID do desafio relacionado', example: 'uuid-desafio' })
  @IsString()
  challengeId: string;

  @ApiProperty({ description: 'Viabilidade Técnica', default: false })
  @IsBoolean()
  technicalFeasibility: boolean;

  @ApiProperty({ description: 'Impacto Potencial', default: false })
  @IsBoolean()
  potentialImpact: boolean;

  @ApiProperty({ description: 'Demanda de Mercado', default: false })
  @IsBoolean()
  marketDemand: boolean;

  @ApiProperty({ description: 'Viabilidade Financeira', default: false })
  @IsBoolean()
  financialFeasibility: boolean;

  @ApiProperty({ description: 'Momento Adequado', default: false })
  @IsBoolean()
  rightTiming: boolean;

  @ApiProperty({ description: 'Inovação', default: false })
  @IsBoolean()
  innovation: boolean;

  @ApiProperty({ description: 'Escalabilidade', default: false })
  @IsBoolean()
  scalability: boolean;

  @ApiProperty({ description: 'Clareza do Objetivo', default: false })
  @IsBoolean()
  goalClarity: boolean;

  @ApiProperty({ description: 'Riscos Aceitáveis', default: false })
  @IsBoolean()
  acceptableRisks: boolean;

  @ApiProperty({ description: 'Recursos Disponíveis', default: false })
  @IsBoolean()
  availableResources: boolean;
}
