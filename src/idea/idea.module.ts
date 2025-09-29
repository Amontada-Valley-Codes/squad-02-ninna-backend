import { Module } from '@nestjs/common';
import { IdeaService } from './idea.service';
import { IdeaController } from './idea.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  controllers: [IdeaController],
  providers: [IdeaService],
  imports: [PrismaModule, JwtModule],
})
export class IdeaModule { }
