import {
  Controller,
  Get,
  Param,
  Delete,
  Body,
  Put,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody, ApiConsumes } from '@nestjs/swagger';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { Auth, User } from 'src/auth/guard/auth.decorator';
import { UpdateUserWithImageDto } from './dto/update-user-with-image.dto';
import { CreateUserDto } from './dto/create-user.dto';

@ApiTags('Usuários') // Grupo no Swagger
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) { }

  // ✅ Listar todos os usuários
  @Get()
  @ApiOperation({ summary: 'Lista todos os usuários cadastrados' })
  @ApiResponse({
    status: 200,
    description: 'Lista retornada com sucesso',
    type: [CreateUserDto]
  })
  async findAll() {
    return this.userService.findAll();
  }

  // ✅ Buscar um usuário específico pelo ID
  @Get(':id')
  @ApiOperation({ summary: 'Busca um usuário pelo ID' })
  @ApiParam({ name: 'id', description: 'ID do usuário', example: '1b2c3d4e' })
  @ApiResponse({ status: 200, description: 'Usuário encontrado', type: CreateUserDto })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  // ✅ Listar todos os usuários de uma empresa específica
  @Get('company/users')
  @Auth('MANAGER')
  @ApiOperation({ summary: 'Lista todos os usuários de uma empresa específica' })
  @ApiResponse({ status: 200, description: 'Usuários da empresa retornados com sucesso', type: [CreateUserDto] })
  @ApiResponse({ status: 404, description: 'Empresa não encontrada' })
  async findAllByCompany(@User('companyId') companyId: string) {
    return this.userService.findAllByCompany(companyId);
  }

  // ✅ Atualizar um usuário
  @Put(':id')
  @UseInterceptors(FileInterceptor('newImage'))
  @ApiOperation({ summary: 'Atualiza um usuário pelo ID' })
  @ApiParam({ name: 'id', description: 'ID do usuário a ser atualizado' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UpdateUserWithImageDto })
  @ApiResponse({ status: 200, description: 'Usuário atualizado com sucesso', type: User })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @UploadedFile() newImage?: Express.Multer.File,
  ) {
    return this.userService.update(id, updateUserDto, newImage);
  }

  // ✅ Remover um usuário
  @Delete(':id')
  @ApiOperation({ summary: 'Remove um usuário pelo ID' })
  @ApiParam({ name: 'id', description: 'ID do usuário', example: '1b2c3d4e' })
  @ApiResponse({ status: 200, description: 'Usuário removido com sucesso', type: CreateUserDto })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  async remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }
}
