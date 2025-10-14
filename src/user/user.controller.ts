import {
  Controller,
  Get,
  Param,
  Patch,
  Delete,
  Body,
  NotFoundException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';

@ApiTags('Usuários') // Grupo no Swagger
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // ✅ Listar todos os usuários
  @Get()
  @ApiOperation({ summary: 'Lista todos os usuários cadastrados' })
  @ApiResponse({ status: 200, description: 'Lista retornada com sucesso' })
  async findAll() {
    return this.userService.findAll();
  }

  // ✅ Buscar um usuário específico pelo ID
  @Get(':id')
  @ApiOperation({ summary: 'Busca um usuário pelo ID' })
  @ApiParam({ name: 'id', description: 'ID do usuário', example: '1b2c3d4e' })
  @ApiResponse({ status: 200, description: 'Usuário encontrado' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  // ✅ Listar todos os usuários de uma empresa específica
  @Get('company/:companyId')
  @ApiOperation({ summary: 'Lista todos os usuários de uma empresa específica' })
  @ApiParam({ name: 'companyId', description: 'ID da empresa', example: 'abc123' })
  @ApiResponse({ status: 200, description: 'Usuários da empresa retornados com sucesso' })
  @ApiResponse({ status: 404, description: 'Empresa não encontrada' })
  async findAllByCompany(@Param('companyId') companyId: string) {
    return this.userService.findAllByCompany(companyId);
  }

  // ✅ Atualizar um usuário
  // @Patch(':id')
  // @ApiOperation({ summary: 'Atualiza um usuário existente' })
  // @ApiParam({ name: 'id', description: 'ID do usuário', example: '1b2c3d4e' })
  // @ApiBody({ type: UpdateUserDto })
  // @ApiResponse({ status: 200, description: 'Usuário atualizado com sucesso' })
  // @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  // async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
  //   return this.userService.update(id, updateUserDto);
  // }

  // ✅ Remover um usuário
  @Delete(':id')
  @ApiOperation({ summary: 'Remove um usuário pelo ID' })
  @ApiParam({ name: 'id', description: 'ID do usuário', example: '1b2c3d4e' })
  @ApiResponse({ status: 200, description: 'Usuário removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }
}
