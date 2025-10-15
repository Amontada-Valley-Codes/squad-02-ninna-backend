import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional, isString, IsString, MinLength } from 'class-validator';
import { UserRole } from '@prisma/client';

export class CreateUserDto {
  @ApiProperty({
    description: 'Nome completo do usuário',
    example: 'Ana Souza',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Endereço de e-mail do usuário (único)',
    example: 'ana.souza@empresa.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    type: 'string',
    description: 'Número de telefone do usuário (opcional)',
    example: '+55 11 99999-9999',
  })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({
    description: 'Senha de acesso do usuário (mínimo 6 caracteres)',
    example: 'senhaSegura123',
  })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({
    description: 'Função do usuário dentro da plataforma',
    enum: UserRole,
    example: UserRole.MANAGER,
  })
  @IsEnum(UserRole)
  role: UserRole;

  @ApiProperty({
    description: 'ID da empresa à qual o usuário pertence (opcional)',
    example: '2e98b92e-1b72-4d72-93f4-6761e18a6e83',
    required: false,
  })
  @IsOptional()
  @IsString()
  companyId?: string;
}
