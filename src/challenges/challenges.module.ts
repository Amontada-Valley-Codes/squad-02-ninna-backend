import { Module } from '@nestjs/common';
import { ChallengesService } from './challenges.service';
import { ChallengesController } from './challenges.controller';
import { PrismaService } from '../prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  controllers: [ChallengesController],
  providers: [ChallengesService, PrismaService],
  exports: [ChallengesService],
  imports: [JwtModule, PrismaModule],
})
export class ChallengesModule { }
