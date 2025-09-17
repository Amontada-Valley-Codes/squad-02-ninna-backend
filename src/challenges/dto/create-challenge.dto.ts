// src/challenges/dto/create-challenge.dto.ts
import { IsString, IsNotEmpty, IsEnum, IsDateString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum PrivacidadeDTO { PUBLICO = 'PUBLICO', PRIVADO = 'PRIVADO' }
export enum StatusDesafioDTO { RASCUNHO = 'RASCUNHO', ATIVO = 'ATIVO', ENCERRADO = 'ENCERRADO' }

export class CreateChallengeDto {
  @ApiProperty({ description: 'Nome do desafio', example: 'Desafio de Inovação em Saúde' })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({ description: 'Tema do desafio', example: 'Tecnologia e Saúde' })
  @IsString()
  tema: string;

  @ApiProperty({ description: 'Descrição detalhada do desafio', example: 'Criar soluções inovadoras para melhorar a saúde pública.' })
  @IsString()
  descricao: string;

  @ApiProperty({ description: 'Tipo de visibilidade do desafio', enum: PrivacidadeDTO, example: PrivacidadeDTO.PUBLICO })
  @IsEnum(PrivacidadeDTO)
  privacidade: PrivacidadeDTO;

  @ApiProperty({ description: 'Data de início do desafio', example: '2025-09-15T08:00:00.000Z' })
  @IsDateString()
  dataInicio: string;

  @ApiProperty({ description: 'Data de término do desafio', example: '2025-12-31T23:59:59.000Z' })
  @IsDateString()
  dataFim: string;

  @ApiPropertyOptional({ description: 'Status inicial do desafio', enum: StatusDesafioDTO, example: StatusDesafioDTO.RASCUNHO })
  @IsOptional()
  @IsEnum(StatusDesafioDTO)
  status?: StatusDesafioDTO;
}
