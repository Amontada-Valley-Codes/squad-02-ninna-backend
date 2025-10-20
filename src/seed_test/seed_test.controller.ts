import { Controller, Post } from '@nestjs/common';
import { TestService } from './seed_test.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SeedResponseDto } from './dto/seed-response.dto';

@ApiTags('Test')
@Controller('test')
export class TestController {
  constructor(private readonly testService: TestService) { }

  @Post('seed')
  @ApiOperation({ summary: 'Popula o banco de dados com seed de teste' })
  @ApiResponse({
    status: 201,
    description: 'Seed executado com sucesso',
    type: SeedResponseDto,
  })
  async seedDatabase() {
    return this.testService.seedDatabase();
  }
}
