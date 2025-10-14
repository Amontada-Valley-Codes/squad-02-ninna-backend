import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-respose.dto';
import { RegisterDto } from './dto/resgister.dto';
import { RegisterResponseDto } from './dto/Register-response.dto';
import { InviteDto } from './dto/inivite.dto';
import { RegisterInviteDto } from './dto/invite-register.dto';
import { Auth, User } from './guard/auth.decorator';
import {
  ApiTags,
  ApiBody,
  ApiCreatedResponse,
  ApiConflictResponse,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiOperation,
} from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) { }

  @Post('login')
  @ApiOperation({ summary: 'Realiza login de um usuário' })
  @ApiBody({ type: LoginDto })
  @ApiOkResponse({ type: LoginResponseDto, description: 'Login realizado com sucesso' })
  @ApiBadRequestResponse({ description: 'Email ou senha inválidos' })
  async login(@Body() dto: LoginDto): Promise<LoginResponseDto> {
    return this.authService.login(dto);
  }

  @Post('register')
  @ApiOperation({ summary: 'Registra um novo usuário' })
  @ApiBody({ type: RegisterDto })
  @ApiCreatedResponse({ description: 'Usuário registrado com sucesso', type: RegisterResponseDto })
  @ApiConflictResponse({ description: 'Email já em uso' })
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Auth('ADMIN', 'MANAGER')
  @Post('invite')
  @ApiOperation({ summary: 'Envia um convite para que um usuário se registre' })
  @ApiBody({ type: InviteDto })
  @ApiCreatedResponse({ description: 'Convite enviado com sucesso' })
  @ApiBadRequestResponse({ description: 'Dados inválidos' })
  async invite(@Body() body: InviteDto, @User('companyId') companyId: string) {
    return this.authService.createInvite(body, companyId);
  }

  @Post('register/invite')
  @ApiOperation({ summary: 'Registra usuário via convite' })
  @ApiBody({ type: RegisterInviteDto })
  @ApiCreatedResponse({ description: 'Usuário cadastrado com sucesso' })
  @ApiBadRequestResponse({ description: 'Convite inválido, usado ou expirado' })
  async registerInvite(@Body() body: RegisterInviteDto) {
    return this.authService.registerViaInvite(body);
  }

  @Post('forgot-password')
  @ApiOperation({ summary: 'Solicita link de redefinição de senha' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'usuario@exemplo.com' },
      },
      required: ['email'],
    },
  })
  @ApiOkResponse({ description: 'Link de recuperação enviado, se o email existir' })
  async forgotPassword(@Body('email') email: string) {
    return this.authService.forgotPassword({ email });
  }

  @Post('reset-password')
  @ApiOperation({ summary: 'Redefine a senha usando token recebido por email' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        token: { type: 'string', example: 'uuid-gerado-no-email' },
        newPassword: { type: 'string', example: 'NovaSenhaSegura123' },
      },
      required: ['token', 'newPassword'],
    },
  })
  @ApiOkResponse({ description: 'Senha redefinida com sucesso' })
  @ApiBadRequestResponse({ description: 'Token inválido ou expirado' })
  async resetPassword(@Body() body: { token: string; newPassword: string }) {
    return this.authService.resetPassword(body);
  }
}
