import {
  Controller,
  Get,
  Delete,
  Body,
  Put,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiConsumes,
} from '@nestjs/swagger';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { Auth, User } from 'src/auth/guard/auth.decorator';
import { UpdateUserWithImageDto } from './dto/update-user-with-image.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { UserResponseDto } from './dto/user-response.dto';

@ApiTags('Usuários')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // ✅ Listar todos os usuários (apenas ADMIN)
  @Get()
  @Auth('ADMIN')
  @ApiOperation({ summary: 'Lista todos os usuários cadastrados (somente ADMIN)' })
  @ApiResponse({
    status: 200,
    description: 'Lista retornada com sucesso',
    type: [CreateUserDto],
  })
  async findAll() {
    return this.userService.findAll();
  }

  // ✅ Buscar dados do usuário autenticado (pelo token)
  @Get('me')
  @Auth()
  @ApiOperation({
    summary: 'Obtém os dados do usuário autenticado',
    description: 'Retorna as informações do usuário com base no token JWT',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário autenticado retornado com sucesso',
    type: UserResponseDto,
  })
  async findMe(@User('sub') userId: string) {
    return this.userService.findOne(userId);
  }

  // ✅ Listar usuários da empresa do usuário autenticado
  @Get('company')
  @Auth('MANAGER')
  @ApiOperation({
    summary: 'Lista os usuários da empresa do usuário autenticado',
    description:
      'Apenas usuários com papel MANAGER podem listar usuários da sua empresa',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuários da empresa retornados com sucesso',
    type: [CreateUserDto],
  })
  async findAllByCompany(@User('companyId') companyId: string) {
    return this.userService.findAllByCompany(companyId);
  }

  // ✅ Atualizar dados do usuário autenticado
  @Put('me')
  @Auth()
  @UseInterceptors(FileInterceptor('newImage'))
  @ApiOperation({
    summary: 'Atualiza os dados do usuário autenticado',
    description:
      'Permite atualizar nome, email, senha ou imagem de perfil do usuário logado',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UpdateUserWithImageDto })
  @ApiResponse({
    status: 200,
    description: 'Usuário atualizado com sucesso',
    type: CreateUserDto,
  })
  async update(
    @User('sub') userId: string,
    @Body() updateUserDto: UpdateUserDto,
    @UploadedFile() newImage?: Express.Multer.File,
  ) {
    return this.userService.update(userId, updateUserDto, newImage);
  }

  // ✅ Remover o próprio usuário (autenticado)
  @Delete('me')
  @Auth()
  @ApiOperation({
    summary: 'Remove o usuário autenticado',
    description: 'Exclui permanentemente o usuário associado ao token JWT',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário removido com sucesso',
  })
  async remove(@User('sub') userId: string) {
    return this.userService.remove(userId);
  }
}
