// src/challenges/dto/challenge-response.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class ChallengeResponseDto {
  @ApiProperty({ 
    description: 'ID único do desafio', 
    example: 'b1a7c8d2-1234-5678-9101-abcdef123456' 
  })
  id: string;

  @ApiProperty({ 
    description: 'Nome do desafio', 
    example: 'Desafio de Inovação em Saúde' 
  })
  nome: string;

  @ApiProperty({ 
    description: 'Tema principal do desafio', 
    example: 'Tecnologia e Saúde' 
  })
  tema: string;

  @ApiProperty({ 
    description: 'Descrição detalhada do desafio', 
    example: 'Criar soluções inovadoras para melhorar a saúde pública.' 
  })
  descricao: string;

  @ApiProperty({ 
    description: 'Tipo de visibilidade do desafio', 
    enum: ['PUBLICO', 'PRIVADO'], 
    example: 'PUBLICO' 
  })
  privacidade: string;

  @ApiProperty({ 
    description: 'Data de início do desafio', 
    example: '2025-09-15T08:00:00.000Z' 
  })
  dataInicio: Date;

  @ApiProperty({ 
    description: 'Data de término do desafio', 
    example: '2025-12-31T23:59:59.000Z' 
  })
  dataFim: Date;

  @ApiProperty({ 
    description: 'Status atual do desafio', 
    enum: ['RASCUNHO', 'ATIVO', 'ENCERRADO'], 
    example: 'ATIVO' 
  })
  status: string;

  @ApiProperty({ 
    description: 'Data e hora de criação do registro', 
    example: '2025-09-01T10:15:30.000Z' 
  })
  createdAt: Date;

  @ApiProperty({ 
    description: 'Data e hora da última atualização do registro', 
    example: '2025-09-10T14:45:00.000Z' 
  })
  updatedAt: Date;
}
