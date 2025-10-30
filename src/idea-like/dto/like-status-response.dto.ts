import { ApiProperty } from '@nestjs/swagger';

export class LikeStatusResponseDto {
  @ApiProperty({
    example: 'f27b5a7d-1c3f-4b12-9f50-78e3a9e1b123',
    description: 'ID da ideia verificada',
  })
  ideaId: string;

  @ApiProperty({
    example: 'a6a8f8b2-ec8f-4c91-9313-91b4a687ed21',
    description: 'ID do usuário que está verificando o status da curtida',
  })
  userId: string;

  @ApiProperty({
    example: true,
    description: 'Indica se o usuário curtiu a ideia (true = curtiu, false = não curtiu)',
  })
  hasLiked: boolean;
}
