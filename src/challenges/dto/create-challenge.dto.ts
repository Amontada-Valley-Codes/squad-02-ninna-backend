import { IsString, IsOptional, IsDateString, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Visibility } from '@prisma/client';

export class CreateChallengeDto {
  @ApiProperty({
    example: 'Hackathon 2025',
    description: 'Nome do desafio',
  })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'Inovação em Saúde',
    description: 'Tema do desafio',
  })
  @IsString()
  theme: string;

  @ApiProperty({
    example: 'Desafio para criar soluções digitais na área da saúde.',
    description: 'Descrição detalhada do desafio',
  })
  @IsString()
  description: string;

  @ApiProperty({
    example: '2025-09-27',
    description: 'Data de início no formato YYYY-MM-DD',
  })
  @IsDateString()
  startDate: string;

  @ApiProperty({
    example: '2025-10-10',
    description: 'Data de término no formato YYYY-MM-DD',
  })
  @IsDateString()
  endDate: string;

  // @ApiProperty({
  //   enum: Visibility,
  //   example: 'INTERNAL',
  //   description: 'Visibilidade do desafio (PUBLIC ou INTERNAL)',
  // })
  // @IsEnum(Visibility)
  // visibility: Visibility;
}

