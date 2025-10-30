import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEmail, MinLength, IsOptional, IsPhoneNumber } from 'class-validator';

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

  @ApiProperty({
    description: 'E-mail do gerente',
    example: 'joao@empresa.com',
  })
  @IsEmail()
  managerEmail: string;

  @ApiProperty({
    description: 'Número de telefone do gerente (formato internacional recomendado)',
    example: '+5511999998888',
  })
  @IsPhoneNumber('BR')
  managerPhone: string;
}


