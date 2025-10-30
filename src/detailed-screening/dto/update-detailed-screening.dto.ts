import { PartialType } from '@nestjs/swagger';
import { CreateDetailedScreeningDto } from './create-detailed-screening.dto';

export class UpdateDetailedScreeningDto extends PartialType(CreateDetailedScreeningDto) { }
