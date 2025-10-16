import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateChecklistDto } from './create-checklist.dto';

export class UpdateChecklistDto extends PartialType(CreateChecklistDto) {
    @ApiPropertyOptional({ example: [{ title: 'Aceitar termos de uso' }] })
    items?: { title: string }[];
}
