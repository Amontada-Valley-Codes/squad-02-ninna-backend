import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCompanyAndManagerDto {
  @ApiProperty({ description: 'Nome da empresa', example: 'TechNova' })
  name: string;

  @ApiProperty({ description: 'CNPJ da empresa', example: '12.345.678/0001-01' })
  cnpj: string;

  @ApiPropertyOptional({ description: 'Descrição da empresa', example: 'Empresa de tecnologia focada em educação' })
  description?: string;

  @ApiProperty({ description: 'Nome do gerente', example: 'João Silva' })
  managerName: string;

  @ApiProperty({ description: 'Email do gerente', example: 'joao@empresa.com' })
  managerEmail: string;

  @ApiProperty({ description: 'Senha do gerente', example: '12345678' })
  managerPassword: string;
}
