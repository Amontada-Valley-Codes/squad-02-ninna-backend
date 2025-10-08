import { Module } from '@nestjs/common';
import { IdeaCommentService } from './idea-comment.service';
import { IdeaCommentController } from './idea-comment.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  controllers: [IdeaCommentController],
  providers: [IdeaCommentService],
  imports: [PrismaModule, JwtModule.register({})],
})
export class IdeaCommentModule { }
