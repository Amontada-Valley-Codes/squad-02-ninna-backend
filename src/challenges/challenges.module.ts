import { Module } from '@nestjs/common';
import { ChallengesService } from './challenges.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PublicChallengesController } from './challenges-public.controller';
import { InternalChallengesController } from './challenges-internal.controller';

@Module({
  controllers: [PublicChallengesController, InternalChallengesController],
  providers: [ChallengesService, PrismaService],
  exports: [ChallengesService],
  imports: [JwtModule, PrismaModule],
})
export class ChallengesModule { }
