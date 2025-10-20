import { ApiProperty } from '@nestjs/swagger';

export class SeedResponseDto {
  @ApiProperty({
    example: true,
    description: 'Indica se a operação de seed foi concluída com sucesso',
  })
  success: boolean;

  @ApiProperty({
    example: 'Banco de dados populado com sucesso.',
    description: 'Mensagem descritiva do resultado da operação',
  })
  message: string;

  @ApiProperty({
    example: {
      users: 5,
      ideas: 10,
      likes: 25,
      comments: 15,
    },
    description: 'Resumo opcional com a contagem de registros criados durante o seed',
    required: false,
  })
  summary?: {
    users?: number;
    ideas?: number;
    likes?: number;
    comments?: number;
    [key: string]: number | undefined;
  };
}
