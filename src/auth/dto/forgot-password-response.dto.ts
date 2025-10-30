import { ApiProperty } from "@nestjs/swagger";

export class ForgotPasswordResponseDto {
  @ApiProperty({
    description: 'Mensagem informando o status da geração do link de recuperação',
    example: 'Link de recuperação gerado com sucesso. Válido por 24 horas.',
  })
  message: string;

  @ApiProperty({
    description: 'Link para redefinição de senha enviado por e-mail (válido por 24h)',
    example: 'http://localhost:3000/resetPassword?token=9b53ff9a-7b77-4c71-88f4-8e4c243b74ad',
  })
  resetLink: string;
}
