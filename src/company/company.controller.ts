import { Controller, Get, Post, Put, Delete, Param, Body, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody, ApiQuery } from '@nestjs/swagger';
import { EmpresaService } from './company.service';
import { CreateEmpresaDto } from './dto/create-empresa.dto';
import { UpdateEmpresaDto } from './dto/update-empresa.dto';
import { Auth, User } from 'src/auth/guard/auth.decorator';
import { CreateCompanyAndManagerDto } from './dto/create-company_and_manager.dto';
import { CreateCompanyWithManagerResponseDto } from './dto/create-company-with-manager-response.dto';

@ApiTags('company')
@Controller('empresas')
export class EmpresaController {
  constructor(private readonly empresaService: EmpresaService) { }

  // Listar todas as empresas
  @Get()
  @Auth('ADMIN', 'MANAGER')
  @ApiOperation({ summary: 'Lista paginada de empresas com seus usuários' })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Número da página (padrão: 1)',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Quantidade de itens por página (padrão: 10)',
    example: 10,
  })
  @ApiResponse({ status: 200, description: 'Lista paginada de empresas' })
  findAll(
    @Query('page') page: number,
    @Query('limit') limit: number,
  ) {
    return this.empresaService.findAll(page, limit);
  }


  // Buscar empresa por ID
  @Get(':id')
  @Auth('ADMIN', 'COMMON', 'EVALUATOR', 'MANAGER')
  @ApiOperation({ summary: 'Busca empresa por ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'Empresa encontrada', type: CreateEmpresaDto })
  findOne(@Param('id') id: string, @User() user) {
    if (user.role !== 'ADMIN' && user.companyId !== id) {
      throw new Error('Acesso negado');
    }
    return this.empresaService.findOne(id);
  }

  // Atualizar empresa
  @Put(':id')
  @Auth('ADMIN', 'MANAGER')
  @ApiOperation({ summary: 'Atualiza empresa pelo ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiBody({ type: UpdateEmpresaDto })
  @ApiResponse({ status: 200, description: 'Empresa atualizada', type: UpdateEmpresaDto })
  update(@Param('id') id: string, @Body() dto: UpdateEmpresaDto, @User() user) {
    if (user.role !== 'ADMIN' && user.companyId !== id) {
      throw new Error('Acesso negado');
    }
    return this.empresaService.update(id, dto);
  }

  // Deletar empresa
  @Delete(':id')
  @Auth('ADMIN', 'MANAGER')
  @ApiResponse({ status: 200, description: 'Empresa Deletada', type: CreateEmpresaDto })
  @ApiOperation({ summary: 'Deleta empresa pelo ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'Empresa deletada' })
  remove(@Param('id') id: string, @User() user) {
    if (user.role !== 'ADMIN' && user.companyId !== id) {
      throw new Error('Acesso negado');
    }
    return this.empresaService.remove(id);
  }

  // Criar empresa com gerente inicial
  @Post('with-manager')
  @Auth('ADMIN')
  @ApiOperation({ summary: 'Cria uma empresa com gerente inicial' })
  @ApiResponse({ status: 201, type: CreateCompanyWithManagerResponseDto, description: 'Empresa criada com sucesso' })
  @ApiResponse({ status: 403, description: 'Somente Admin global pode criar empresas' })
  async createCompany(
    @Body() dto: CreateCompanyAndManagerDto,
    @User('sub') userId: string
  ) {
    return this.empresaService.createCompanyWithManager(userId, dto);
  }
}
