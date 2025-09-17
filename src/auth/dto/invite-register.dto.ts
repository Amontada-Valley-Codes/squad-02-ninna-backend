import { IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterInviteDto {
  @ApiProperty({ description: 'Token do convite', example: 'uuid-ou-token-do-convite' })
  @IsString()
  token: string;

  @ApiProperty({ description: 'Nome do usuário', example: 'Joaquim Lima' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Senha do usuário', minLength: 6, example: 'password123' })
  @IsString()
  @MinLength(6)
  password: string;
}