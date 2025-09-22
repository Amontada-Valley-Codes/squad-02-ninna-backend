import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsInt, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { UserRole } from '@prisma/client';

export class CreateUsuarioDto {
  @ApiProperty({ example: 'João da Silva', description: 'Nome completo do usuário' })
  @IsString()
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  nome: string;

  @ApiProperty({ example: 'joao@email.com', description: 'Email do usuário' })
  @IsEmail({}, { message: 'Email inválido' })
  email: string;

  @ApiProperty({ example: '123456', description: 'Senha com no mínimo 6 caracteres' })
  @IsString()
  @MinLength(6, { message: 'Senha deve ter pelo menos 6 caracteres' })
  senha: string;

  @ApiProperty({ enum: UserRole, example: UserRole.ADMIN, description: 'Role do usuário' })
  @IsEnum(UserRole, { message: 'Role inválida' })
  role: UserRole;

  @ApiProperty({ example: 1, description: 'ID da empresa à qual o usuário será vinculado' })
  @IsInt({ message: 'empresaId deve ser um número' })
  empresaId: number;
}
