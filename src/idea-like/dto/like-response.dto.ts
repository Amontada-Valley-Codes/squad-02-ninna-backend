import { ApiProperty } from '@nestjs/swagger';

export class LikeResponseDto {
  @ApiProperty({
    example: 'b2f4a61c-873e-4d5b-95c9-9dfb65d0e123',
    description: 'ID da curtida registrada',
  })
  id: string;

  @ApiProperty({
    example: 'f27b5a7d-1c3f-4b12-9f50-78e3a9e1b123',
    description: 'ID da ideia curtida',
  })
  ideaId: string;

  @ApiProperty({
    example: 'a6a8f8b2-ec8f-4c91-9313-91b4a687ed21',
    description: 'ID do usuário que curtiu',
  })
  userId: string;

  @ApiProperty({
    example: true,
    description: 'Indica se a curtida foi adicionada (true) ou removida (false)',
  })
  liked: boolean;

  @ApiProperty({
    example: '2025-10-20T15:30:00.000Z',
    description: 'Data e hora em que a ação foi registrada',
  })
  createdAt: Date;
}
