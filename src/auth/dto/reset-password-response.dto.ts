import { ApiProperty } from "@nestjs/swagger";

export class ResetPasswordResponseDto {
  @ApiProperty({
    description: 'Mensagem de status da redefinição de senha',
    example: 'Senha redefinida com sucesso',
  })
  message: string;
}