import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateIdeaCommentDto {
  @ApiProperty({ example: 'uuid-da-ideia' })
  @IsString()
  @IsNotEmpty()
  ideaId: string;

  @ApiProperty({ example: 'Achei essa ideia muito interessante!' })
  @IsString()
  @IsNotEmpty()
  text: string;
}
