import { ApiProperty } from "@nestjs/swagger";
import { StartupStage, Segment, Technology } from "@prisma/client";
import { ArrayNotEmpty, IsArray, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateStartupDto {
  @ApiProperty({ description: 'Nome da startup', example: 'TechNova' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'CNPJ da startup', example: '12.345.678/0001-01', required: false })
  @IsString()
  @IsOptional()
  cnpj: string;

  @ApiProperty({ description: 'Segmentos de atuação da startup', enum: Segment, isArray: true, example: [Segment.EDUCATION, Segment.AI] })
  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(Segment)
  segment: Segment[];

  @ApiProperty({ description: 'Problemas que a startup resolve', example: ['Falta de engajamento', 'Dificuldade de acompanhamento'] })
  @IsArray()
  @ArrayNotEmpty()
  @IsString()
  problems: string;

  @ApiProperty({ description: 'Tecnologias utilizadas', enum: Technology, isArray: true, example: [Technology.AI, Technology.MOBILE] })
  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(Technology)
  technologies: Technology[];

  @ApiProperty({ description: 'Estágio atual da startup', enum: StartupStage, example: StartupStage.IDEATION })
  @IsEnum(StartupStage)
  stage: StartupStage;

  @ApiProperty({ description: 'Localização da startup', example: 'São Paulo, SP', required: false })
  @IsString()
  @IsOptional()
  location: string;

  @ApiProperty({ description: 'Fundadores da startup', example: ['Ana Souza', 'Carlos Lima'], required: false })
  @IsArray()
  @ArrayNotEmpty()
  @IsString()
  @IsOptional()
  founders: string[];

  @ApiProperty({ description: 'Pitch da startup', example: 'Plataforma de aprendizado personalizada usando AI.', required: false })
  @IsString()
  @IsOptional()
  pitch: string;

  @ApiProperty({ description: 'Links da startup (site, LinkedIn, Instagram, etc.)', example: ['https://technova.com', 'https://linkedin.com/technova'], required: false })
  @IsArray()
  @IsString()
  @IsOptional()
  links: string[];
}
