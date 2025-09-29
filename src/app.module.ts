import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { StartupModule } from './startup/startup.module';
import { ChallengesModule } from './challenges/challenges.module';
import { AuthModule } from './auth/auth.module';
import { EmpresasModule } from './company/company.module';


@Module({
  imports: [PrismaModule, AuthModule, ChallengesModule, EmpresasModule, StartupModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
