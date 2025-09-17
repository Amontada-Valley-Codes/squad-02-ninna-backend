import { ApiProperty } from '@nestjs/swagger';
import { TypeUsers } from '@prisma/client';

export class RegisterResponseDto {
  @ApiProperty({ example: 1, description: 'ID do usuário' })
  id: number;

  @ApiProperty({ example: 'Joaquim Lima', description: 'Nome do usuário' })
  name: string;

  @ApiProperty({ example: 'joaquim@gmail.com', description: 'Email do usuário' })
  email: string;

  @ApiProperty({
    description: 'Tipo do usuário',
    enum: TypeUsers,
    example: TypeUsers.common
  })
  typeUser: TypeUsers;
}
