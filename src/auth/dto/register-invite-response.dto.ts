import { ApiProperty } from "@nestjs/swagger";

export class RegisterInviteResponseDto {
  @ApiProperty({
    description: 'Mensagem de confirmação do cadastro do usuário convidado',
    example: 'Usuário cadastrado com sucesso',
  })
  message: string;

  @ApiProperty({
    description: 'Identificador único do usuário recém-criado',
    example: 'a50ba22c-ee57-4026-9a43-a667c788054a',
  })
  userId: string;
}