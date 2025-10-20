import { ApiProperty } from '@nestjs/swagger';

export class IdeaRankingResponseDto {
  @ApiProperty({ example: 'f27b5a7d-1c3f-4b12-9f50-78e3a9e1b123', description: 'ID da ideia' })
  id: string;

  @ApiProperty({ example: 'Plataforma de Inovação Sustentável', description: 'Título da ideia' })
  title: string;

  @ApiProperty({ example: 'Ideia que visa reduzir o desperdício de energia nas empresas.', description: 'Descrição da ideia' })
  description: string;

  @ApiProperty({ example: 120, description: 'Número total de curtidas da ideia' })
  likesCount: number;

  @ApiProperty({ example: 45, description: 'Número total de comentários da ideia' })
  commentsCount: number;

  @ApiProperty({ example: '2025-10-19T18:42:13.123Z', description: 'Data de criação da ideia' })
  createdAt: Date;
}