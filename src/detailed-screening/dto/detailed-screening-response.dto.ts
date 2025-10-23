import { ApiProperty } from '@nestjs/swagger';

export class DetailedScreeningResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  challengeId: string;

  @ApiProperty()
  innovation: string;

  @ApiProperty()
  innovationNote: number;

  @ApiProperty()
  technicalFeasibility: string;

  @ApiProperty()
  feasibilityNote: number;

  @ApiProperty()
  marketPotential: string;

  @ApiProperty()
  potentialNote: number;

  @ApiProperty()
  socialImpact: string;

  @ApiProperty()
  impactNote: number;

  @ApiProperty()
  profitability: string;

  @ApiProperty()
  profitabilityNote: number;

  @ApiProperty()
  implementationTime: string;

  @ApiProperty()
  implementationNote: number;

  @ApiProperty()
  scalability: string;

  @ApiProperty()
  scalabilityNote: number;

  @ApiProperty()
  competitiveDifferentiation: string;

  @ApiProperty()
  differentiationNote: number;

  @ApiProperty()
  sustainability: string;

  @ApiProperty()
  sustainabilityNote: number;

  @ApiProperty()
  strategicAlignment: string;

  @ApiProperty()
  strategicNote: number;

  @ApiProperty()
  score: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
