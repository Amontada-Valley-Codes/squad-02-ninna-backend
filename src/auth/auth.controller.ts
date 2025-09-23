import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-respose.dto';
import { RegisterDto } from './dto/resgister.dto';
import {
  ApiTags,
  ApiBody,
  ApiCreatedResponse,
  ApiConflictResponse,
  ApiOkResponse,
  ApiBadRequestResponse,
} from '@nestjs/swagger';
import { RegisterResponseDto } from './dto/Register-response.dto';
import { InviteDto } from './dto/inivite.dto';
import { RegisterInviteDto } from './dto/invite-register.dto';
import { Auth, User } from './guard/auth.decorator';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) { }

  @Post('login')
  @ApiBody({ type: LoginDto })
  @ApiOkResponse({ type: LoginResponseDto, description: 'Login realizado com sucesso' })
  @ApiBadRequestResponse({ description: 'Email ou senha inválidos' })
  async login(@Body() dto: LoginDto): Promise<LoginResponseDto> {
    return this.authService.login(dto);
  }

  @Post('register')
  @ApiBody({ type: RegisterDto })
  @ApiCreatedResponse({ description: 'Usuário registrado com sucesso', type: RegisterResponseDto })
  @ApiConflictResponse({ description: 'Email já em uso' })
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Auth('Admin', 'Manager')
  @Post('invite')
  @ApiBody({ type: InviteDto })
  @ApiCreatedResponse({ description: 'Convite enviado com sucesso' })
  @ApiBadRequestResponse({ description: 'Dados inválidos' })
  async invite(@Body() body: InviteDto, @User('companyId') companyId: string) {
    return this.authService.createInvite(body, companyId);
  }

  @Post('register/invite')
  @ApiBody({ type: RegisterInviteDto })
  @ApiCreatedResponse({ description: 'Usuário cadastrado com sucesso' })
  @ApiBadRequestResponse({ description: 'Convite inválido, usado ou expirado' })
  async registerInvite(@Body() body: RegisterInviteDto) {
    return this.authService.registerViaInvite(body);
  }
}

