import { IsEmail, IsEnum, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TypeUsers } from '@prisma/client';

export class RegisterDto {
  @ApiProperty({
    description: 'User name',
    example: 'Joaquim Lima'
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'User email address',
    example: 'joaquim@gmail.com'
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'User password',
    minLength: 6,
    example: 'password123'
  })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({
    description: 'Type of user',
    enum: TypeUsers,        // enum do Prisma
    example: TypeUsers.common // valor de exemplo
  })
  @IsEnum(TypeUsers)       
  typeUser: TypeUsers; 
}
