import { Controller, Post } from '@nestjs/common';
import { TestService } from './seed_test.service'; 
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Test')
@Controller('test')
export class TestController {
  constructor(private readonly testService: TestService) {}

  @Post('seed')
  @ApiOperation({ summary: 'Popula o banco de dados com seed de teste' })
  async seedDatabase() {
    return this.testService.seedDatabase();
  }
}
