import { PartialType, ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class UpdateIdeaBodyDto {
  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Melhorar o processo de onboarding',
    description: 'Novo título da ideia',
    required: false,
  })
  title?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Usar gamificação para engajar novos funcionários',
    description: 'Nova descrição da ideia',
    required: false,
  })
  description?: string;
}
