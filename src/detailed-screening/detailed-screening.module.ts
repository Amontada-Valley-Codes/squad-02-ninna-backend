import { Module } from '@nestjs/common';
import { DetailedScreeningService } from './detailed-screening.service';
import { DetailedScreeningController } from './detailed-screening.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [DetailedScreeningController],
  providers: [DetailedScreeningService, PrismaService],
})
export class DetailedScreeningModule { }
