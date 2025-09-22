// src/challenges/dto/create-challenge.dto.ts
import { IsString, IsNotEmpty, IsEnum, IsDateString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Visibility, FunnelStage } from '@prisma/client'; // Importando os enums do Prisma

export class CreateChallengeDto {
  @ApiProperty({ description: 'Nome do desafio', example: 'Desafio de Inovação em Saúde' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Tema do desafio', example: 'Tecnologia e Saúde' })
  @IsString()
  @IsOptional()
  theme?: string;

  @ApiProperty({ description: 'Descrição detalhada do desafio', example: 'Criar soluções inovadoras para melhorar a saúde pública.' })
  @IsString()
  description: string;

  @ApiProperty({ description: 'Visibilidade do desafio', enum: Visibility, example: Visibility.Public })
  @IsEnum(Visibility)
  visibility: Visibility;

  @ApiProperty({ description: 'Data de início do desafio', example: '2025-09-15T08:00:00.000Z' })
  @IsDateString()
  startDate: string;

  @ApiProperty({ description: 'Data de término do desafio', example: '2025-12-31T23:59:59.000Z' })
  @IsDateString()
  endDate: string;

  @ApiPropertyOptional({ description: 'Status inicial do desafio', enum: FunnelStage, example: FunnelStage.IdeaGeneration })
  @IsOptional()
  @IsEnum(FunnelStage)
  status?: FunnelStage;
}
