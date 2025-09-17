import { ApiProperty } from "@nestjs/swagger";
import { Maturity } from "@prisma/client"
import { ArrayNotEmpty, IsArray, IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateStartupDto {
  @ApiProperty({ description: 'Nome da startup', example: 'TechNova' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'CNPJ da startup', example: '12.345.678/0001-01' })
  @IsString()
  @IsNotEmpty()
  cnpj: string;

  @ApiProperty({ description: 'Segmento da startup', example: 'Educação' })
  @IsString()
  @IsNotEmpty()
  segment: string;

  @ApiProperty({ description: 'Problemas que a startup resolve', example: ['Falta de engajamento', 'Dificuldade de acompanhamento'] })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  problem: string[];

  @ApiProperty({ description: 'Tecnologias utilizadas', example: ['AI', 'Mobile App'] })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  technologies: string[];

  @ApiProperty({ description: 'Maturidade da startup', enum: Maturity, example: Maturity.IDEATION })
  @IsEnum(Maturity)
  maturity: Maturity;

  @ApiProperty({ description: 'Localização da startup', example: 'São Paulo, SP' })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiProperty({ description: 'Fundadores da startup', example: ['Ana Souza', 'Carlos Lima'] })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  founders: string[];

  @ApiProperty({ description: 'Pitch da startup', example: 'Plataforma de aprendizado personalizada usando AI.' })
  @IsString()
  @IsNotEmpty()
  pitch: string;

  @ApiProperty({ description: 'Links da startup (site, LinkedIn, Instagram, etc.)', example: ['https://technova.com', 'https://linkedin.com/technova'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  links: string[];
}
