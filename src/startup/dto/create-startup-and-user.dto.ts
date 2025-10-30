import { IsString, IsOptional, IsArray, IsEnum, IsNotEmpty, IsEmail, IsPhoneNumber } from 'class-validator';
import { Segment, Technology, StartupStage } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStartupAndUserDto {
  // ----------------------------
  // Dados da Startup
  // ----------------------------
  @ApiProperty({ description: 'Nome da startup', example: 'Startup ABC' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'CNPJ da startup', example: '12.345.678/0001-90' })
  @IsString()
  @IsNotEmpty()
  cnpj: string;

  @ApiProperty({
    description: 'Segmentos de atuação da startup',
    example: ['FINTECH', 'EDUCATION'],
    isArray: true,
  })
  @IsArray()
  @IsEnum(Segment, { each: true })
  segment: Segment[];

  @ApiProperty({
    description: 'Tecnologias utilizadas pela startup',
    example: ['AI', 'BLOCKCHAIN'],
    isArray: true,
  })
  @IsArray()
  @IsEnum(Technology, { each: true })
  technologies: Technology[];

  @ApiProperty({ description: 'Problemas que a startup resolve', example: 'Soluções financeiras para pequenas empresas', required: false })
  @IsString()
  @IsOptional()
  problems?: string;

  @ApiProperty({ description: 'Estágio atual da startup', example: 'IDEATION', enum: StartupStage })
  @IsEnum(StartupStage)
  stage: StartupStage;

  @ApiProperty({ description: 'Localização da startup', example: 'São Paulo, SP' })
  @IsString()
  location: string;

  @ApiProperty({ description: 'Fundadores da startup', example: ['João Silva', 'Maria Souza'], isArray: true })
  @IsArray()
  @IsString({ each: true })
  founders: string[];

  @ApiProperty({ description: 'Pitch da startup', example: 'Startup que conecta pequenas empresas a soluções financeiras inovadoras' })
  @IsString()
  pitch: string;

  @ApiProperty({
    description: 'Links úteis da startup (site, redes sociais, pitch deck)',
    example: ['https://startupabc.com', 'https://linkedin.com/startupabc'],
    isArray: true,
  })
  @IsArray()
  @IsString({ each: true })
  links: string[];

  // ----------------------------
  // Dados do Usuário da Startup
  // ----------------------------
  @ApiProperty({ description: 'E-mail do usuário da startup', example: 'contact@startupabc.com' })
  @IsEmail()
  userEmail: string;

  @ApiProperty({
    description: 'Número de telefone do usuário (formato internacional recomendado)',
    example: '+5511999998888',
  })
  @IsPhoneNumber('BR')
  userPhone: string;
}
