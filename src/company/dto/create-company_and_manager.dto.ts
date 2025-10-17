import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEmail, MinLength, IsOptional } from 'class-validator';

export class CreateCompanyAndManagerDto {
  @ApiProperty({
    description: 'Nome da empresa',
    example: 'TechNova',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'CNPJ da empresa',
    example: '12.345.678/0001-01',
  })
  @IsString()
  cnpj: string;

  @ApiPropertyOptional({
    description: 'Descrição da empresa',
    example: 'Empresa de tecnologia focada em educação',
  })
  @IsOptional()
  @IsString()
  description?: string;

  // @ApiProperty({
  //   description: 'Nome do gerente',
  //   example: 'João Silva',
  // })
  // @IsString()
  // managerName: string;

  @ApiProperty({
    description: 'E-mail do gerente',
    example: 'joao@empresa.com',
  })
  @IsEmail()
  managerEmail: string;

  // @ApiProperty({
  //   description: 'Senha do gerente (mínimo 6 caracteres)',
  //   example: '12345678',
  // })
  // @IsString()
  // @MinLength(6)
  // managerPassword: string;
}

