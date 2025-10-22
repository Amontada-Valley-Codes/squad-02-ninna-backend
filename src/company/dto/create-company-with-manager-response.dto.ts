import { ApiProperty } from '@nestjs/swagger';

class ManagerInviteResponseDto {
  @ApiProperty({
    description: 'Mensagem de status do convite enviado ao gerente',
    example: 'Convite criado com sucesso',
  })
  message: string;

  @ApiProperty({
    description: 'Link do convite enviado ao gerente',
    example: 'http://localhost:3000/signinInvite?token=b27f48fd-c8ca-4920-9a1d-e7f2a2b3308c',
  })
  inviteLink: string;
}

class CompanyResponseDto {
  @ApiProperty({
    description: 'ID da empresa criada',
    example: '045e1f4e-7fc5-456b-b66a-664534e8dfc0',
  })
  id: string;

  @ApiProperty({
    description: 'Nome da empresa',
    example: 'TechNova',
  })
  name: string;

  @ApiProperty({
    description: 'CNPJ da empresa',
    example: '12.345.678/0001-55',
  })
  cnpj: string;

  @ApiProperty({
    description: 'Descrição da empresa',
    example: 'Empresa de tecnologia focada em educação',
  })
  description: string;
}

export class  CreateCompanyWithManagerResponseDto {
  @ApiProperty({
    description: 'Dados da empresa criada',
    type: CompanyResponseDto,
  })
  newCompany: CompanyResponseDto;

  @ApiProperty({
    description: 'Dados do convite do gerente',
    type: ManagerInviteResponseDto,
  })
  manager: ManagerInviteResponseDto;
}
