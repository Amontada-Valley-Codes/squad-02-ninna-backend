import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, Length, Matches } from 'class-validator';

export class CreateEmpresaDto {

  @ApiProperty({
    description: 'Nome da empresa',
    example: 'TechNova',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'CNPJ da empresa, deve ser único',
    example: '12.345.678/0001-99',
  })
  @IsString()
  @Matches(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/, {
    message: 'CNPJ deve estar no formato 00.000.000/0000-00',
  })
  cnpj: string;

  @ApiProperty({
    description: 'Descrição opcional da empresa',
    example: 'Empresa especializada em soluções de tecnologia educacional',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;
}
