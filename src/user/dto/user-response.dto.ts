import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';

class CompanyResponseDto {
  @ApiProperty({
    description: 'Nome da empresa vinculada ao usuário',
    example: 'testando rotas',
  })
  name: string;
}

export class UserResponseDto {
  @ApiProperty({
    description: 'Nome do usuário',
    example: 'teste',
  })
  name: string;

  @ApiProperty({
    description: 'E-mail do usuário',
    example: 'dev.valdiano@gmail.com',
  })
  email: string;

  @ApiProperty({
    description: 'Função (role) do usuário no sistema',
    enum: UserRole,
    example: UserRole.MANAGER,
  })
  role: UserRole;

  @ApiProperty({
    description: 'Número de telefone do usuário (pode ser nulo)',
    example: null,
    required: false,
    nullable: true,
  })
  phone: string | null;

  @ApiProperty({
    description: 'Imagem de perfil do usuário (pode ser nula)',
    example: null,
    required: false,
    nullable: true,
  })
  pictures: string | null;

  @ApiProperty({
    description: 'Empresa associada ao usuário',
    type: CompanyResponseDto,
    required: false,
  })
  company: CompanyResponseDto;
}
