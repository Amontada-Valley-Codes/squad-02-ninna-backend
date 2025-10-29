import { ApiProperty } from '@nestjs/swagger';
import { Visibility } from '@prisma/client';
import { IsEnum } from 'class-validator';

export class UpdateVisibilityDto {
  @ApiProperty({ enum: Visibility, description: 'Nova visibilidade do desafio' })
  @IsEnum(Visibility)
  visibility: Visibility;
}
