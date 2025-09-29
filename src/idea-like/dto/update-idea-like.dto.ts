import { PartialType } from '@nestjs/swagger';
import { CreateIdeaLikeDto } from './create-idea-like.dto';

export class UpdateIdeaLikeDto extends PartialType(CreateIdeaLikeDto) {}
