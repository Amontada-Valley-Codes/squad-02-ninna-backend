import { IsEmail, IsEnum, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';

export class RegisterDto {
  @ApiProperty({
    description: 'ID da empresa à qual o usuário pertence',
    example: '7f80289d-658d-4a91-9de7-82e91fff8fce'
  })
  @IsString()
  companyId: string;

  @ApiProperty({
    description: 'Nome do usuário',
    example: 'Joaquim Lima'
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Email do usuário',
    example: 'joaquim@gmail.com'
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Senha do usuário (mínimo 6 caracteres)',
    minLength: 6,
    example: 'password123'
  })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({
    description: 'Papel do usuário',
    enum: UserRole,
    example: UserRole.COMMON
  })
  @IsEnum(UserRole)
  role: UserRole;
}
