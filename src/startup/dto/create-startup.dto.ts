import { ApiProperty } from "@nestjs/swagger";
import { StartupStage, Segment, Technology } from "@prisma/client";
import {
  ArrayNotEmpty,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from "class-validator";

export class CreateStartupDto {
  @ApiProperty({
    description: "Nome da startup",
    example: "TechNova",
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: "CNPJ da startup",
    example: "12.345.678/0001-01",
  })
  @IsString()
  @IsNotEmpty()
  cnpj: string;

  @ApiProperty({
    description: "Segmentos de atuação da startup",
    enum: Segment,
    isArray: true,
    example: [Segment.EDUCATION, Segment.AI],
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(Segment, { each: true })
  segment: Segment[];

  @ApiProperty({
    description: "Tecnologias utilizadas pela startup",
    enum: Technology,
    isArray: true,
    example: [Technology.AI, Technology.MOBILE],
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(Technology, { each: true })
  technologies: Technology[];

  @ApiProperty({
    description: "Problemas que a startup resolve",
    example: "Falta de engajamento em plataformas de aprendizado",
    required: false,
  })
  @IsString()
  @IsOptional()
  problems?: string;

  @ApiProperty({
    description: "Estágio atual da startup",
    enum: StartupStage,
    example: StartupStage.IDEATION,
  })
  @IsEnum(StartupStage)
  stage: StartupStage;

  @ApiProperty({
    description: "Localização da startup",
    example: "São Paulo, SP",
  })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiProperty({
    description: "Fundadores da startup",
    example: ["Ana Souza", "Carlos Lima"],
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  founders: string[];

  @ApiProperty({
    description: "Pitch da startup",
    example: "Plataforma de aprendizado personalizada usando IA.",
  })
  @IsString()
  @IsNotEmpty()
  pitch: string;

  @ApiProperty({
    description: "Links da startup (site, LinkedIn, etc.)",
    example: ["https://technova.com", "https://linkedin.com/company/technova"],
    required: false,
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  links?: string[];
}
