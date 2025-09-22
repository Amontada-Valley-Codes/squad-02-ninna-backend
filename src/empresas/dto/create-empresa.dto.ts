import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length, Matches } from 'class-validator';

export class CreateEmpresaDto {
  @ApiProperty({ example: 'Minha Empresa', description: 'Nome completo da empresa' })
  @IsString()
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  @Length(3, 100, { message: 'Nome deve ter entre 3 e 100 caracteres' })
  nome: string;

  @ApiProperty({ example: 'slug da minha empresa', description: 'Slug único da empresa para URLs' })
  @IsString()
  @IsNotEmpty({ message: 'Slug é obrigatório' })
  @Matches(/^[a-z0-9-]+$/, { message: 'Slug só pode conter letras minúsculas, números e hifens' })
  slug: string;
}
