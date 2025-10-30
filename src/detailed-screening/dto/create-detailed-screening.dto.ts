import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, IsUUID, Min, Max } from 'class-validator';

export class CreateDetailedScreeningDto {
    @ApiProperty({
        description: 'ID do desafio relacionado',
        example: 'c9f1a4b2-7c1d-4b1b-b0a1-2d6a9e7a4f12',
    })
    @IsUUID()
    challengeId: string;

    @ApiProperty({ example: 'A solução propõe uma inovação disruptiva no mercado.' })
    @IsString()
    innovation: string;

    @ApiProperty({ example: 8 })
    @IsInt()
    @Min(0)
    @Max(10)
    innovationNote: number;

    @ApiProperty({ example: 'A tecnologia está pronta para ser implementada.' })
    @IsString()
    technicalFeasibility: string;

    @ApiProperty({ example: 9 })
    @IsInt()
    @Min(0)
    @Max(10)
    feasibilityNote: number;

    @ApiProperty({ example: 'O mercado-alvo é amplo e em crescimento.' })
    @IsString()
    marketPotential: string;

    @ApiProperty({ example: 7 })
    @IsInt()
    @Min(0)
    @Max(10)
    potentialNote: number;

    @ApiProperty({ example: 'Impacta positivamente comunidades locais.' })
    @IsString()
    socialImpact: string;

    @ApiProperty({ example: 8 })
    @IsInt()
    @Min(0)
    @Max(10)
    impactNote: number;

    @ApiProperty({ example: 'Alta lucratividade projetada em 2 anos.' })
    @IsString()
    profitability: string;

    @ApiProperty({ example: 9 })
    @IsInt()
    @Min(0)
    @Max(10)
    profitabilityNote: number;

    @ApiProperty({ example: 'Implementação em até 6 meses.' })
    @IsString()
    implementationTime: string;

    @ApiProperty({ example: 7 })
    @IsInt()
    @Min(0)
    @Max(10)
    implementationNote: number;

    @ApiProperty({ example: 'A solução pode ser facilmente expandida para outros mercados.' })
    @IsString()
    scalability: string;

    @ApiProperty({ example: 8 })
    @IsInt()
    @Min(0)
    @Max(10)
    scalabilityNote: number;

    @ApiProperty({ example: 'Oferece diferenciais claros frente à concorrência.' })
    @IsString()
    competitiveDifferentiation: string;

    @ApiProperty({ example: 9 })
    @IsInt()
    @Min(0)
    @Max(10)
    differentiationNote: number;

    @ApiProperty({ example: 'Promove práticas sustentáveis no longo prazo.' })
    @IsString()
    sustainability: string;

    @ApiProperty({ example: 8 })
    @IsInt()
    @Min(0)
    @Max(10)
    sustainabilityNote: number;

    @ApiProperty({ example: 'Está alinhado com a estratégia da empresa.' })
    @IsString()
    strategicAlignment: string;

    @ApiProperty({ example: 9 })
    @IsInt()
    @Min(0)
    @Max(10)
    strategicNote: number;
}
