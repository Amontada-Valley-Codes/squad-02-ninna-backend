import { ApiProperty } from "@nestjs/swagger";

export class InviteResponseDto {
  @ApiProperty({ example: 'Convite enviado com sucesso', description: 'Mensagem de sucesso' })
  message: string;
}