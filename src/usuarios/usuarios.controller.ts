import { Controller, Get, Post, Body, Param, ParseIntPipe, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UsuariosService } from './usuarios.service';

@ApiTags('usuarios')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('usuarios')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuariosService) {}

  // Criar novo usuário vinculado à empresa do gestor logado
  @Post()
  @Roles('ADMIN', 'GESTOR')
  @ApiOperation({ summary: 'Cria um novo usuário vinculado a uma empresa' })
  @ApiBody({ type: CreateUsuarioDto })
  @ApiResponse({ status: 201, description: 'Usuário criado', type: CreateUsuarioDto })
  create(@Body() dto: CreateUsuarioDto, @Request() req: any) {
    // O serviço pode extrair o empresaId do token, se não for enviado
    return this.usuarioService.create({ ...dto, empresaId: req.user.empresaId });
  }

  // Listar todos os usuários da empresa do usuário logado
  @Get()
  @Roles('ADMIN', 'GESTOR')
  @ApiOperation({ summary: 'Lista usuários da empresa do usuário logado' })
  @ApiResponse({ status: 200, description: 'Lista de usuários', type: [CreateUsuarioDto] })
  findAll(@Request() req: any) {
    return this.usuarioService.findByEmpresa(req.user.empresaId);
  }

  // Listar usuários por empresa via parâmetro (opcional)
  @Get('empresa/:empresaId')
  @Roles('ADMIN', 'GESTOR')
  @ApiOperation({ summary: 'Lista usuários de uma empresa específica' })
  @ApiParam({ name: 'empresaId', type: Number })
  @ApiResponse({ status: 200, description: 'Lista de usuários', type: [CreateUsuarioDto] })
  findByEmpresa(@Param('empresaId', ParseIntPipe) empresaId: number) {
    return this.usuarioService.findByEmpresa(empresaId);
  }
}
