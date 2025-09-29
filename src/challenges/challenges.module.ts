import { Module } from '@nestjs/common';
import { ChallengesService } from './challenges.service';
import { ChallengesController } from './challenges.controller';
import { PrismaService } from '../prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';

@Module({
  controllers: [ChallengesController],
  providers: [ChallengesService, PrismaService],
  exports: [ChallengesService],
  imports: [JwtModule],
})
export class ChallengesModule { }
