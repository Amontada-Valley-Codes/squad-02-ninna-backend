import { Module } from '@nestjs/common';
import { IdeaLikeService } from './idea-like.service';
import { IdeaLikeController } from './idea-like.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  controllers: [IdeaLikeController],
  providers: [IdeaLikeService],
  imports: [PrismaModule,  JwtModule.register({})],
})
export class IdeaLikeModule { }
