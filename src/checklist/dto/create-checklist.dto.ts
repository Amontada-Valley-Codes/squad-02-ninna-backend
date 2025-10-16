import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class ChecklistItemDto {
  @ApiProperty({ example: 'Preencher perfil' })
  @IsString()
  title: string;
}

export class CreateChecklistDto {
  @ApiProperty({ example: 'Checklist de Onboarding' })
  @IsString()
  title: string;

  @ApiProperty({ type: [ChecklistItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ChecklistItemDto)
  items: ChecklistItemDto[];
}
