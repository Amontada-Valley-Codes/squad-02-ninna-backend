import { ApiProperty } from '@nestjs/swagger';

export class LikeCountResponseDto {
  @ApiProperty({
    example: 'f27b5a7d-1c3f-4b12-9f50-78e3a9e1b123',
    description: 'ID da ideia',
  })
  ideaId: string;

  @ApiProperty({
    example: 128,
    description: 'Número total de curtidas da ideia',
  })
  likesCount: number;
}
