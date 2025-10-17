import { ApiProperty } from '@nestjs/swagger';

class CompanyResponse {
  @ApiProperty({
    description: 'Identificador único da empresa',
    example: 'db5624ad-a66e-47be-84f6-f38ba83fe10a',
  })
  id: string;

  @ApiProperty({
    description: 'Nome da empresa',
    example: 'empresa teste',
  })
  name: string;

  @ApiProperty({
    description: 'CNPJ da empresa',
    example: '12.345.678/0001-01',
  })
  cnpj: string;

  @ApiProperty({
    description: 'Descrição da empresa',
    example: 'Empresa de tecnologia focada em educação',
  })
  description: string;
}

class ManagerInviteResponse {
  @ApiProperty({
    description: 'Mensagem de status do convite do gerente',
    example: 'Convite enviado com sucesso',
  })
  message: string;
}

export class CreateCompanyWithManagerResponseDto {
  @ApiProperty({ type: CompanyResponse })
  newCompany: CompanyResponse;

  @ApiProperty({ type: ManagerInviteResponse })
  manager: ManagerInviteResponse;
}
