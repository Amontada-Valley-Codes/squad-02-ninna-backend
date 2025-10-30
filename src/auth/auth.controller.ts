import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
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
import { ResetPasswordDto } from './dto/reset-password.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import { RegisterDto } from './dto/register.dto';
import { InviteResponseDto } from './dto/invite-respose.dto';
import { RegisterInviteResponseDto } from './dto/register-invite-response.dto';
import { ForgotPasswordResponseDto } from './dto/forgot-password-response.dto';
import { ResetPasswordResponseDto } from './dto/reset-password-response.dto';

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
  @ApiCreatedResponse({
    description: 'Convite enviado com sucesso',
    type: InviteResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Dados inválidos' })
  async invite(
    @Body() body: InviteDto,
    @User('companyId') companyId: string,
  ) {
    return this.authService.createInvite(body, companyId);
  }


  @Post('register/invite')
  @ApiOperation({ summary: 'Registra usuário via convite' })
  @ApiBody({ type: RegisterInviteDto })
  @ApiCreatedResponse({
    description: 'Usuário cadastrado com sucesso',
    type: RegisterInviteResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Convite inválido, usado ou expirado',
  })
  async registerInvite(@Body() body: RegisterInviteDto) {
    return this.authService.registerViaInvite(body);
  }


  @Post('forgot-password')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR', 'COMMON', 'STARTUP')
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
  @ApiOkResponse({
    description: 'Link de recuperação enviado, se o email existir',
    type: ForgotPasswordResponseDto, // ✅ especifica o tipo de resposta
  })
  async forgotPassword(@Body('email') email: string) {
    return this.authService.forgotPassword({ email });
  }


  @Post('reset-password')
  @ApiOperation({ summary: 'Redefine a senha usando token recebido por email' })
  @ApiBody({ type: ResetPasswordDto }) // ✅ usar DTO
  @ApiOkResponse({
    description: 'Senha redefinida com sucesso',
    type: ResetPasswordResponseDto, // ✅ tipo de resposta
  })
  @ApiBadRequestResponse({ description: 'Token inválido ou expirado' })
  async resetPassword(@Body() body: ResetPasswordDto) {
    return this.authService.resetPassword(body);
  }

}
