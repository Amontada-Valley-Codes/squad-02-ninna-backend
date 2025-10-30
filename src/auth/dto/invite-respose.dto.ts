import { ApiProperty } from '@nestjs/swagger';

export class InviteResponseDto {
  @ApiProperty({
    example: 'Convite criado com sucesso',
    description: 'Mensagem de sucesso do envio do convite',
  })
  message: string;

  @ApiProperty({
    example: 'http://localhost:3000/signinInvite?token=b27f48fd-c8ca-4920-9a1d-e7f2a2b3308c',
    description: 'Link de convite gerado para o novo usuário',
  })
  inviteLink: string;
}
