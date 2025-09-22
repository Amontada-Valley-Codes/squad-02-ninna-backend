import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { EmpresaService} from './empresas.service';
import { CreateEmpresaDto} from './dto/create-empresa.dto';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UpdateEmpresaDto } from './dto/update-empresa.dto';

@ApiTags('empresas')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('empresas')
export class EmpresaController {
  constructor(private readonly empresaService: EmpresaService) {}

  // Criar nova empresa
  @Post()
  @Roles('ADMIN', 'GESTOR') // Ambos podem criar
  @ApiOperation({ summary: 'Cria uma nova empresa' })
  @ApiBody({ type: CreateEmpresaDto })
  @ApiResponse({ status: 201, description: 'Empresa criada', type: CreateEmpresaDto })
  create(@Body() dto: CreateEmpresaDto) {
    return this.empresaService.create(dto);
  }

  // Listar todas as empresas
  @Get()
  @Roles('ADMIN') // Apenas ADMIN vê todas
  @ApiOperation({ summary: 'Lista todas as empresas' })
  @ApiResponse({ status: 200, description: 'Lista de empresas', type: [CreateEmpresaDto] })
  findAll() {
    return this.empresaService.findAll();
  }

  // Buscar empresa por ID
  @Get(':id')
  @Roles('ADMIN') 
  @ApiOperation({ summary: 'Busca empresa por ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Empresa encontrada', type: CreateEmpresaDto })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.empresaService.findOne(id);
  }

  // Atualizar empresa
  @Put(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Atualiza empresa pelo ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateEmpresaDto })
  @ApiResponse({ status: 200, description: 'Empresa atualizada', type: UpdateEmpresaDto })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEmpresaDto) {
    return this.empresaService.update(id, dto);
  }

  // Deletar empresa
  @Delete(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Deleta empresa pelo ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Empresa deletada' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.empresaService.remove(id);
  }
}
