import { ApiProperty } from "@nestjs/swagger";

export class InviteResponseDto {
  @ApiProperty({
    description: 'Mensagem indicando o status do envio do convite',
    example: 'Convite enviado com sucesso',
  })
  message: string;
}