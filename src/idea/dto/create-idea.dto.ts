import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateIdeaDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'Melhorar o processo de onboarding' })
    title: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'Usar gamificação para engajar novos funcionários' })
    description: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({ example: 'uuid-do-desafio' })
    challengeId: string;
}
