import { ApiProperty } from '@nestjs/swagger';

export class ChecklistResponseDto {
  @ApiProperty({
    example: 'Checklist approved com 7 critérios positivos.',
    description: 'Mensagem de status do checklist',
  })
  message: string;

  @ApiProperty({
    example: 'APPROVED',
    description: 'Status geral do checklist (APPROVED, REJECTED, PENDING)',
  })
  status: string;

  @ApiProperty({ example: 1, description: 'Identificador único do checklist' })
  id: number;

  @ApiProperty({
    example: '42373b3f-553d-4a91-9cee-9b1df3e17113',
    description: 'ID do desafio relacionado ao checklist',
  })
  challengeId: string;

  @ApiProperty({ example: true, description: 'Viabilidade técnica do projeto' })
  technicalFeasibility: boolean;

  @ApiProperty({ example: true, description: 'Potencial de impacto do projeto' })
  potentialImpact: boolean;

  @ApiProperty({ example: true, description: 'Demanda de mercado' })
  marketDemand: boolean;

  @ApiProperty({ example: true, description: 'Viabilidade financeira' })
  financialFeasibility: boolean;

  @ApiProperty({
    example: true,
    description: 'Momento adequado (timing) do projeto',
  })
  rightTiming: boolean;

  @ApiProperty({ example: true, description: 'Nível de inovação' })
  innovation: boolean;

  @ApiProperty({ example: false, description: 'Potencial de escalabilidade' })
  scalability: boolean;

  @ApiProperty({ example: false, description: 'Clareza nos objetivos do projeto' })
  goalClarity: boolean;

  @ApiProperty({ example: true, description: 'Riscos aceitáveis para o projeto' })
  acceptableRisks: boolean;

  @ApiProperty({ example: false, description: 'Recursos disponíveis para execução' })
  availableResources: boolean;

  @ApiProperty({
    example: 'APPROVED',
    description: 'Status final do checklist (APPROVED, REJECTED, PENDING)',
  })
  checklistStatus: string;

  @ApiProperty({
    example: '2025-10-22T01:33:34.778Z',
    description: 'Data de criação do registro',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2025-10-22T01:33:34.778Z',
    description: 'Data da última atualização do registro',
  })
  updatedAt: Date;
}
