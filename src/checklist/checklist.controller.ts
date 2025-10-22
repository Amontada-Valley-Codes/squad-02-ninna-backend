import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { ChecklistService } from './checklist.service';
import { CreateChecklistDto } from './dto/create-checklist.dto';
import { UpdateChecklistDto } from './dto/update-checklist.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { ChecklistResponseDto } from './dto/checklist-response.dto';

@ApiTags('Checklist')
@Controller('checklists')
export class ChecklistController {
  constructor(private readonly checklistService: ChecklistService) {}

  // ======================================================
  // 🟢 CREATE
  // ======================================================
  @Post()
  @ApiOperation({
    summary: 'Cria um checklist vinculado a um desafio',
    description:
      'Cria um novo checklist associado a um desafio existente (relação 1:1). ' +
      'Caso o desafio já possua um checklist, será retornado erro de conflito.',
  })
  @ApiBody({
    type: CreateChecklistDto,
    description: 'Dados necessários para criar o checklist',
  })
  @ApiResponse({
    type: ChecklistResponseDto,
    status: 201,
    description: 'Checklist criado com sucesso.',
  })
  @ApiResponse({
    status: 409,
    description: 'O desafio informado já possui um checklist cadastrado.',
  })
  create(@Body() dto: CreateChecklistDto) {
    return this.checklistService.create(dto);
  }

  // ======================================================
  // 🔵 READ ALL
  // ======================================================
  @Get()
  @ApiOperation({
    summary: 'Lista todos os checklists',
    description:
      'Retorna todos os checklists cadastrados, incluindo seus desafios relacionados.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de checklists retornada com sucesso.',
  })
  findAll() {
    return this.checklistService.findAll();
  }

  // ======================================================
  // 🟣 READ ONE (by ID)
  // ======================================================
  @Get(':id')
  @ApiOperation({
    summary: 'Busca um checklist pelo seu ID',
    description:
      'Retorna um checklist específico com base no seu identificador numérico.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID numérico do checklist',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Checklist encontrado com sucesso.',
  })
  @ApiResponse({
    status: 404,
    description: 'Checklist não encontrado.',
  })
  findOne(@Param('id') id: string) {
    return this.checklistService.findOne(+id);
  }

  // ======================================================
  // 🟠 READ BY CHALLENGE
  // ======================================================
  @Get('challenge/:challengeId')
  @ApiOperation({
    summary: 'Busca checklist por ID do desafio',
    description:
      'Retorna o checklist vinculado a um desafio específico (UUID do desafio).',
  })
  @ApiParam({
    name: 'challengeId',
    description: 'UUID do desafio vinculado ao checklist',
    example: '8f1a7dcd-7c3a-4a7f-b32d-8127b8d8d6e4',
  })
  @ApiResponse({
    status: 200,
    description: 'Checklist encontrado para o desafio informado.',
  })
  @ApiResponse({
    status: 404,
    description: 'Nenhum checklist encontrado para o desafio informado.',
  })
  findByChallenge(@Param('challengeId') challengeId: string) {
    return this.checklistService.findByChallenge(challengeId);
  }

  // ======================================================
  // 🟡 UPDATE
  // ======================================================
  @Put(':id')
  @ApiOperation({
    summary: 'Atualiza um checklist existente',
    description:
      'Atualiza os campos booleanos de um checklist já existente com base em seu ID numérico.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID numérico do checklist a ser atualizado',
    example: 1,
  })
  @ApiBody({
    type: UpdateChecklistDto,
    description: 'Campos do checklist a serem atualizados',
  })
  @ApiResponse({
    status: 200,
    description: 'Checklist atualizado com sucesso.',
  })
  @ApiResponse({
    status: 404,
    description: 'Checklist não encontrado.',
  })
  update(@Param('id') id: string, @Body() dto: UpdateChecklistDto) {
    return this.checklistService.update(+id, dto);
  }

  // ======================================================
  // 🔴 DELETE
  // ======================================================
  @Delete(':id')
  @ApiOperation({
    summary: 'Remove um checklist existente',
    description:
      'Exclui permanentemente um checklist com base no seu ID numérico. ' +
      'A operação é irreversível.',
  })
  @ApiParam({
    name: 'id',
    description: 'ID numérico do checklist a ser removido',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Checklist removido com sucesso.',
  })
  @ApiResponse({
    status: 404,
    description: 'Checklist não encontrado.',
  })
  remove(@Param('id') id: string) {
    return this.checklistService.remove(+id);
  }
}
