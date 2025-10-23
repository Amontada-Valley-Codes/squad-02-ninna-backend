import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional, IsPhoneNumber } from 'class-validator';
import { UserRole } from '@prisma/client';

export class InviteDto {
  @ApiProperty({
    description: 'Email do usuário a ser convidado',
    example: 'joaquim@gmail.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Tipo de usuário a ser convidado',
    enum: UserRole,
    example: UserRole.COMMON,
  })
  @IsEnum(UserRole)
  role: UserRole;

  @ApiProperty({
    description: 'Número de telefone do usuário (opcional, formato internacional recomendado)',
    example: '+5511999998888',
  })
  @IsPhoneNumber('BR')
  phone: string;
}
