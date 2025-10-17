import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { StartupModule } from './startup/startup.module';
import { ChallengesModule } from './challenges/challenges.module';
import { AuthModule } from './auth/auth.module';
import { EmpresasModule } from './company/company.module';
import { IdeaModule } from './idea/idea.module';
import { IdeaCommentModule } from './idea-comment/idea-comment.module';
import { IdeaLikeModule } from './idea-like/idea-like.module';
import { SeedTestModule } from './seed_test/seed_test.module';
import { UserModule } from './user/user.module';
import { ChecklistModule } from './checklist/checklist.module';
import { MailModule } from './mail/mail.module';


@Module({
  imports: [PrismaModule, AuthModule, ChallengesModule, EmpresasModule, StartupModule, IdeaModule, IdeaCommentModule, IdeaLikeModule, SeedTestModule, UserModule, ChecklistModule, MailModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
