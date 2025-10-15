import { ApiPropertyOptional, PartialType, OmitType } from '@nestjs/swagger';
import { UpdateUserDto } from './update-user.dto';
import { Expose } from 'class-transformer';


export class UpdateUserWithImageDto extends PartialType(
    OmitType(UpdateUserDto, ['role', 'companyId'] as const),
) {
    @ApiPropertyOptional({
        type: 'string',
        format: 'binary',
        description: 'Imagem do usuário (opcional)',
    })
    @Expose()
    newImage?: any; // multer preenche este campo
}
