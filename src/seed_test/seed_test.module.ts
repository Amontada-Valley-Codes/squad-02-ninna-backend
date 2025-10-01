import { Module } from '@nestjs/common';
import { TestService } from './seed_test.service';
import { TestController } from './seed_test.controller';

@Module({
  controllers: [TestController],
  providers: [TestService],
})
export class SeedTestModule {}
