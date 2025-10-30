import { Module } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { DashboardService } from './dashboard.service';
import { ChallengesModule } from 'src/challenges/challenges.module'; // caminho correto

@Module({
  imports: [ChallengesModule], // importa o módulo que exporta o ChallengesService
  controllers: [DashboardController],
  providers: [DashboardService, PrismaService],
})
export class DashboardModule {}
