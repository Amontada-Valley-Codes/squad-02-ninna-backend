import { ApiProperty } from '@nestjs/swagger';
import { Segment, Technology, StartupStage } from '@prisma/client';

/**
 * Representa os dados da startup recém-criada
 */
export class StartupResponseDto {
  @ApiProperty({ example: '76295705-305f-4fe8-9593-f7f0addefc18', description: 'ID único da startup' })
  id: string;

  @ApiProperty({ example: 'Startup ABC', description: 'Nome da startup' })
  name: string;

  @ApiProperty({ example: '12.345.678/0001-60', description: 'CNPJ da startup' })
  cnpj: string;

  @ApiProperty({
    example: ['FINTECH', 'EDUCATION'],
    description: 'Segmentos de atuação da startup',
    isArray: true,
    enum: Segment,
  })
  segment: Segment[];

  @ApiProperty({
    example: ['AI', 'BLOCKCHAIN'],
    description: 'Tecnologias utilizadas pela startup',
    isArray: true,
    enum: Technology,
  })
  technologies: Technology[];

  @ApiProperty({
    example: 'Soluções financeiras para pequenas empresas',
    description: 'Problemas que a startup resolve',
  })
  problems?: string;

  @ApiProperty({
    example: 'IDEATION',
    enum: StartupStage,
    description: 'Estágio atual da startup',
  })
  stage: StartupStage;

  @ApiProperty({ example: 'São Paulo, SP', description: 'Localização da startup' })
  location: string;

  @ApiProperty({
    example: ['João Silva', 'Maria Souza'],
    description: 'Nomes dos fundadores da startup',
    isArray: true,
  })
  founders: string[];

  @ApiProperty({
    example: 'Startup que conecta pequenas empresas a soluções financeiras inovadoras',
    description: 'Pitch (resumo) da startup',
  })
  pitch: string;

  @ApiProperty({
    example: ['https://startupabc.com', 'https://linkedin.com/startupabc'],
    description: 'Links úteis relacionados à startup',
    isArray: true,
  })
  links: string[];

  @ApiProperty({
    example: '2025-10-29T13:31:32.887Z',
    description: 'Data de criação do registro',
  })
  createdAt: string;

  @ApiProperty({
    example: '2025-10-29T13:31:32.887Z',
    description: 'Data da última atualização',
  })
  updatedAt: string;
}

/**
 * Representa o resultado do convite do usuário da startup
 */
export class StartupUserInviteResponseDto {
  @ApiProperty({ example: 'Convite criado com sucesso', description: 'Mensagem de confirmação' })
  message: string;

  @ApiProperty({
    example: 'https://plataforma-inovacao-squad02-front-e.vercel.app/signinInvite?token=5b80a600-63b5-4f55-8f41-d8bd8f8f1961',
    description: 'Link do convite enviado por e-mail',
  })
  inviteLink: string;

  @ApiProperty({
    example: 'https://plataforma-inovacao-squad02-front-e.vercel.app/signinInvite?token=5b80a600-63b5-4f55-8f41-d8bd8f8f1961',
    description: 'Link direto para WhatsApp ou outro meio de compartilhamento',
  })
  zap: string;
}

/**
 * DTO de resposta principal do endpoint de criação de startup com usuário
 */
export class CreateStartupWithUserResponseDto {
  @ApiProperty({
    description: 'Dados da startup criada',
    type: StartupResponseDto,
  })
  newStartup: StartupResponseDto;

  @ApiProperty({
    description: 'Informações sobre o convite enviado ao usuário da startup',
    type: StartupUserInviteResponseDto,
  })
  userStartup: StartupUserInviteResponseDto;
}
