import { Controller, Get, Post, Put, Delete, Param, Body, ParseIntPipe, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { EmpresaService } from './company.service';
import { CreateEmpresaDto } from './dto/create-empresa.dto';
import { UpdateEmpresaDto } from './dto/update-empresa.dto';
import { Auth } from 'src/auth/guard/auth.decorator';
import { CreateCompanyAndManagerDto } from './dto/create-company_and_manager.dto';

@ApiTags('company')
@Controller('empresas')
export class EmpresaController {
  constructor(private readonly empresaService: EmpresaService) { }

  // Criar nova empresa
  // @Post()
  // @Auth('Admin')
  // @ApiOperation({ summary: 'Cria uma nova empresa' })
  // @ApiBody({ type: CreateEmpresaDto })
  // @ApiResponse({ status: 201, description: 'Empresa criada', type: CreateEmpresaDto })
  // create(@Body() dto: CreateEmpresaDto) {
  //   return this.empresaService.create(dto);
  // }

  // Listar todas as empresas
  @Get()
  @Auth()
  @ApiOperation({ summary: 'Lista todas as empresas' })
  @ApiResponse({ status: 200, description: 'Lista de empresas', type: [CreateEmpresaDto] })
  findAll() {
    return this.empresaService.findAll();
  }

  // Buscar empresa por ID
  @Get(':id')
  @Auth('Admin')
  @ApiOperation({ summary: 'Busca empresa por ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'Empresa encontrada', type: CreateEmpresaDto })
  findOne(@Param('id') id: string, @Req() req) {
    if (req.user.role !== 'Admin' && req.user.companyId !== id) {
      throw new Error('Acesso negado');
    }
    return this.empresaService.findOne(id);
  }

  // Atualizar empresa
  @Put(':id')
  @Auth('Admin', 'Manager')
  @ApiOperation({ summary: 'Atualiza empresa pelo ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiBody({ type: UpdateEmpresaDto })
  @ApiResponse({ status: 200, description: 'Empresa atualizada', type: UpdateEmpresaDto })
  update(@Param('id') id: string, @Body() dto: UpdateEmpresaDto, @Req() req) {
    if (req.user.role !== 'Admin' && req.user.companyId !== id) {
      throw new Error('Acesso negado');
    }
    return this.empresaService.update(id, dto);
  }

  // Deletar empresa
  @Delete(':id')
  @Auth('Admin', 'Manager')
  @ApiOperation({ summary: 'Deleta empresa pelo ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'Empresa deletada' })
  remove(@Param('id') id: string, @Req() req) {
    if (req.user.role !== 'Admin' && req.user.companyId !== id) {
      throw new Error('Acesso negado');
    }
    return this.empresaService.remove(id);
  }

  @Post('with-manager')
  @Auth('Admin')
  @ApiOperation({ summary: 'Cria uma empresa com gerente inicial' })
  @ApiResponse({ status: 201, description: 'Empresa criada com sucesso' })
  @ApiResponse({ status: 403, description: 'Somente Admin global pode criar empresas' })
  async createCompany(@Body() dto: CreateCompanyAndManagerDto, @Req() req) {
    // req.user.id deve vir do AuthGuard/JWT
    // console.log(dto);
    
    return this.empresaService.createCompanyWithManager(req.user.sub, dto);
  }
}
