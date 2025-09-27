import { PartialType } from '@nestjs/swagger';
import { CreateIdeaCommentDto } from './create-idea-comment.dto';

export class UpdateIdeaCommentDto extends PartialType(CreateIdeaCommentDto) {}
