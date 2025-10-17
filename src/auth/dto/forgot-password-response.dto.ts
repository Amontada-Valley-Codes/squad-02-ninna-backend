import { ApiProperty } from "@nestjs/swagger";

export class ForgotPasswordResponseDto {
  @ApiProperty({
    description: 'Mensagem de status do envio do link de recuperação',
    example: 'Email inválido.',
  })
  message: string;
}