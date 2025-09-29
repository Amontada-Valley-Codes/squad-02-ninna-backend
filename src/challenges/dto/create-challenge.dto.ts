import { IsString, IsOptional, IsDateString, IsEnum } from 'class-validator';
import { Visibility } from '@prisma/client';

export class CreateChallengeDto {
  @IsString()
  name: string;

  @IsString()
  theme: string;

  @IsString()
  description: string;

  @IsDateString()
  startDate: string; // Ex.: "2025-09-27"

  @IsDateString()
  endDate: string; // Ex.: "2025-10-10"

  @IsEnum(Visibility)
  visibility: Visibility; // "PUBLIC" ou "INTERNAL"
}
