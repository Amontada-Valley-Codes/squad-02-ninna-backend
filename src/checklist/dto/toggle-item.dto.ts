import { ApiProperty } from '@nestjs/swagger';

export class ToggleItemDto {
  @ApiProperty({ example: true, description: 'Se o item está concluído ou não' })
  completed: boolean;
}
