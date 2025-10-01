import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CommentBodyDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Achei essa ideia muito interessante!',
    description: 'Texto do comentário feito na ideia',
  })
  text: string;
}
