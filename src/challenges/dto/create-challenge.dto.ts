import { IsString, IsNotEmpty, IsEnum, IsOptional, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Visibility } from '@prisma/client';

export class CreateChallengeDto {
  @ApiProperty({ description: 'Nome do desafio', example: 'Desafio de Inovação em Saúde' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Tema do desafio', example: 'Tecnologia e Saúde' })
  @IsString()
  @IsOptional()
  theme?: string;

  @ApiProperty({ description: 'Descrição detalhada do desafio', example: 'Criar soluções inovadoras.' })
  @IsString()
  description: string;

  @ApiProperty({ description: 'Visibilidade do desafio', enum: Visibility, example: Visibility.PUBLIC })
  @IsEnum(Visibility)
  visibility: Visibility;

  @ApiProperty({ description: 'Data de início do desafio', example: '2025-09-15' })
  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'startDate must be in YYYY-MM-DD format' })
  startDate: string;

  @ApiProperty({ description: 'Data de término do desafio', example: '2025-12-31' })
  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'endDate must be in YYYY-MM-DD format' })
  endDate: string;
}
