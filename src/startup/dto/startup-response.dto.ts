import { ApiProperty } from "@nestjs/swagger";
import { StartupStage, Segment, Technology } from "@prisma/client";

export class StartupResponseDto {
  @ApiProperty({
    description: "ID único da startup",
    example: "9c1b73d0-3b9d-4d77-b3d8-42b32b871f4e",
  })
  id: string;

  @ApiProperty({ description: "Nome da startup", example: "TechNova" })
  name: string;

  @ApiProperty({ description: "CNPJ da startup", example: "12.345.678/0001-01" })
  cnpj: string;

  @ApiProperty({
    description: "Segmentos de atuação da startup",
    enum: Segment,
    isArray: true,
    example: [Segment.EDUCATION, Segment.AI],
  })
  segment: Segment[];

  @ApiProperty({
    description: "Tecnologias utilizadas pela startup",
    enum: Technology,
    isArray: true,
    example: [Technology.AI, Technology.MOBILE],
  })
  technologies: Technology[];

  @ApiProperty({
    description: "Problemas resolvidos pela startup",
    example: "Falta de engajamento em plataformas de aprendizado",
    required: false,
    nullable: true,
  })
  problems?: string | null;

  @ApiProperty({
    description: "Estágio atual da startup",
    enum: StartupStage,
    example: StartupStage.IDEATION,
  })
  stage: StartupStage;

  @ApiProperty({
    description: "Localização da startup",
    example: "São Paulo, SP",
  })
  location: string;

  @ApiProperty({
    description: "Fundadores da startup",
    example: ["Ana Souza", "Carlos Lima"],
  })
  founders: string[];

  @ApiProperty({
    description: "Pitch da startup",
    example: "Plataforma de aprendizado personalizada usando IA.",
  })
  pitch: string;

  @ApiProperty({
    description: "Links da startup (site, LinkedIn, etc.)",
    example: ["https://technova.com", "https://linkedin.com/company/technova"],
    required: false,
    nullable: true,
  })
  links?: string[] | null;

  @ApiProperty({
    description: "Data de criação do registro",
    example: "2025-10-11T12:34:56.789Z",
  })
  createdAt: Date;

  @ApiProperty({
    description: "Data da última atualização do registro",
    example: "2025-10-11T12:34:56.789Z",
  })
  updatedAt: Date;
}
