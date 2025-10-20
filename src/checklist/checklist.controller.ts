import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ChecklistService } from './checklist.service';
import { CreateChecklistDto } from './dto/create-checklist.dto';
import { UpdateChecklistDto } from './dto/update-checklist.dto';
import { ToggleItemDto } from './dto/toggle-item.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam } from '@nestjs/swagger';

@ApiTags('Checklist')
@Controller('checklist')
export class ChecklistController {
  constructor(private readonly checklistService: ChecklistService) {}

  // Criar checklist (opcionalmente com itens)
  @Post()
  @ApiOperation({ summary: 'Criar novo checklist (pode ser vazio)' })
  @ApiBody({ type: CreateChecklistDto })
  @ApiResponse({ status: 201, description: 'Checklist criado com sucesso.', type: CreateChecklistDto })
  create(@Body() dto: CreateChecklistDto) {
    return this.checklistService.create(dto);
  }

  // Listar todos os checklists
  @Get()
  @ApiOperation({ summary: 'Listar todos os checklists' })
  @ApiResponse({ status: 200, description: 'Lista de checklists.', type: [CreateChecklistDto] })
  findAll() {
    return this.checklistService.findAll();
  }

  // Obter checklist por ID
  @Get(':id')
  @ApiOperation({ summary: 'Obter checklist pelo ID' })
  @ApiParam({ name: 'id', description: 'ID do checklist', example: 'uuid-do-checklist' })
  @ApiResponse({ status: 200, description: 'Checklist encontrado.', type: CreateChecklistDto })
  @ApiResponse({ status: 404, description: 'Checklist não encontrado.' })
  findOne(@Param('id') id: string) {
    return this.checklistService.findOne(id);
  }

  // Atualizar checklist e itens (substituindo os itens se enviados)
  @Put(':id')
  @ApiOperation({ summary: 'Atualizar checklist (opcionalmente com itens)' })
  @ApiParam({ name: 'id', description: 'ID do checklist', example: 'uuid-do-checklist' })
  @ApiBody({ type: UpdateChecklistDto })
  @ApiResponse({ status: 200, description: 'Checklist atualizado com sucesso.', type: UpdateChecklistDto })
  @ApiResponse({ status: 404, description: 'Checklist não encontrado.' })
  update(@Param('id') id: string, @Body() dto: UpdateChecklistDto) {
    return this.checklistService.update(id, dto);
  }

  // Remover checklist completo
  @Delete(':id')
  @ApiOperation({ summary: 'Remover checklist completo' })
  @ApiParam({ name: 'id', description: 'ID do checklist', example: 'uuid-do-checklist' })
  @ApiResponse({ status: 200, description: 'Checklist removido com sucesso.', type: CreateChecklistDto })
  @ApiResponse({ status: 404, description: 'Checklist não encontrado.' })
  remove(@Param('id') id: string) {
    return this.checklistService.remove(id);
  }

  // Adicionar itens a um checklist existente
  @Post(':id/items')
  @ApiOperation({ summary: 'Adicionar itens a um checklist existente' })
  @ApiParam({ name: 'id', description: 'ID do checklist', example: 'uuid-do-checklist' })
  @ApiBody({ schema: { type: 'array', items: { type: 'object', properties: { title: { type: 'string', example: 'Novo item' } } } } })
  @ApiResponse({ status: 201, description: 'Itens adicionados com sucesso.' })
  addItems(@Param('id') id: string, @Body() items: { title: string }[]) {
    return this.checklistService.addItems(id, items);
  }

  // Remover item específico
  @Delete('item/:itemId')
  @ApiOperation({ summary: 'Remover item específico de um checklist' })
  @ApiParam({ name: 'itemId', description: 'ID do item', example: 'uuid-do-item' })
  @ApiResponse({ status: 200, description: 'Item removido com sucesso.' })
  @ApiResponse({ status: 404, description: 'Item não encontrado.' })
  removeItem(@Param('itemId') itemId: string) {
    return this.checklistService.removeItem(itemId);
  }

  // Marcar item como concluído ou não
  @Put('item/:itemId')
  @ApiOperation({ summary: 'Marcar item como concluído ou não' })
  @ApiParam({ name: 'itemId', description: 'ID do item', example: 'uuid-do-item' })
  @ApiBody({ type: ToggleItemDto, description: 'Definir se o item está concluído ou não' })
  @ApiResponse({ status: 200, description: 'Item atualizado com sucesso.' })
  @ApiResponse({ status: 404, description: 'Item não encontrado.' })
  toggleItem(@Param('itemId') itemId: string, @Body() body: ToggleItemDto) {
    return this.checklistService.toggleItemCompleted(itemId, body.completed);
  }
}
