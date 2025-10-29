import { Controller, Post, Patch, Param, Get } from '@nestjs/common';
import { ConnectionsService } from './connections.service';
import { User } from 'src/auth/guard/auth.decorator';
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';

@Controller('connections')
export class ConnectionsController {
  constructor(private readonly service: ConnectionsService) { }


  @Post('request/:challengeId')
  @ApiOperation({
    summary: 'Solicitar conexão com desafio público',
    description:
      'Permite que uma startup solicite conexão (match) com um desafio público. ' +
      'Cria um registro com status "INTEREST" na tabela ChallengeStartupConnection.',
  })
  @ApiParam({
    name: 'challengeId',
    description: 'ID do desafio público para o qual a startup quer solicitar match',
    example: '9d9d4b0c-0a7a-4e77-87a9-ffb322dbb514',
  })
  @ApiResponse({
    status: 201,
    description: 'Solicitação de match criada com sucesso.',
  })
  @ApiResponse({
    status: 400,
    description: 'Já existe uma solicitação para este desafio.',
  })
  @ApiResponse({
    status: 404,
    description: 'Desafio não encontrado.',
  })
  requestConnection(
    @User('startupId') startupId: string,
    @Param('challengeId') challengeId: string,
  ) {
    return this.service.requestConnection(challengeId, startupId);
  }


  @Patch(':id/accept')
  @ApiOperation({
    summary: 'Aceitar solicitação de match',
    description:
      'Permite que a empresa aceite a solicitação feita por uma startup. ' +
      'Atualiza o status da conexão para "MATCH".',
  })
  @ApiParam({
    name: 'id',
    description: 'ID da conexão a ser aceita',
    example: 'f8c20b83-c7df-4a27-9ec9-54b64e32a1d2',
  })
  @ApiResponse({
    status: 200,
    description: 'Conexão atualizada para status MATCH.',
  })
  @ApiResponse({
    status: 404,
    description: 'Conexão não encontrada.',
  })
  acceptConnection(@Param('id') id: string) {
    return this.service.acceptConnection(id);
  }


  @Patch(':id/reject')
  @ApiOperation({
    summary: 'Recusar solicitação de match',
    description:
      'Permite que a empresa recuse a solicitação de conexão feita por uma startup. ' +
      'O registro é removido do banco de dados.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID da conexão a ser rejeitada',
    example: 'b2ad75a9-4ddf-41a3-90d4-5f6a1e0e99b3',
  })
  @ApiResponse({
    status: 200,
    description: 'Solicitação de match rejeitada com sucesso.',
  })
  @ApiResponse({
    status: 404,
    description: 'Conexão não encontrada.',
  })
  rejectConnection(@Param('id') id: string) {
    return this.service.rejectConnection(id);
  }


  @Get(':companyId/pending')
  @ApiOperation({
    summary: 'Listar solicitações pendentes',
    description:
      'Retorna todas as solicitações de match feitas por startups ainda pendentes de avaliação pela empresa.',
  })
  @ApiParam({
    name: 'companyId',
    description: 'ID da empresa que deseja listar suas solicitações pendentes',
    example: 'c22f1343-84ac-49b0-93e5-1d56af4e6e57',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de conexões pendentes retornada com sucesso.',
  })
  getPending(@Param('companyId') companyId: string) {
    return this.service.getPendingConnections(companyId);
  }


  @Get(':companyId/matched')
  @ApiOperation({
    summary: 'Listar conexões aprovadas',
    description:
      'Retorna todas as conexões que já foram aceitas pela empresa (status "MATCH").',
  })
  @ApiParam({
    name: 'companyId',
    description: 'ID da empresa que deseja listar suas conexões aprovadas',
    example: 'c22f1343-84ac-49b0-93e5-1d56af4e6e57',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de conexões aprovadas retornada com sucesso.',
  })
  getMatched(@Param('companyId') companyId: string) {
    return this.service.getApprovedConnections(companyId);
  }
}
