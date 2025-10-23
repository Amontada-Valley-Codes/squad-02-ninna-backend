import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  Body,
  Put,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { DetailedScreeningService } from './detailed-screening.service';
import { CreateDetailedScreeningDto } from './dto/create-detailed-screening.dto';
import { DetailedScreeningResponseDto } from './dto/detailed-screening-response.dto';

@ApiTags('Detailed Screening')
@Controller('detailed-screening')
export class DetailedScreeningController {
  constructor(private readonly service: DetailedScreeningService) { }

  @Post()
  @ApiOperation({ summary: 'Cria uma avaliação detalhada para um desafio' })
  @ApiResponse({ status: 201, type: DetailedScreeningResponseDto, description: 'Avaliação criada com sucesso' })
  @ApiBody({ type: CreateDetailedScreeningDto })
  create(@Body() dto: CreateDetailedScreeningDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lista todas as avaliações detalhadas' })
  @ApiResponse({
    status: 200,
    description: 'Lista de avaliações detalhadas',
    type: [DetailedScreeningResponseDto],
  })
  findAll() {
    return this.service.findAll();
  }

  @Get(':challengeId')
  @ApiOperation({ summary: 'Busca avaliação detalhada por ID do desafio' })
  @ApiParam({ name: 'challengeId', type: String })
  @ApiResponse({
    status: 200,
    description: 'Avaliação detalhada encontrada',
    type: DetailedScreeningResponseDto,
  })
  findByChallengeId(@Param('challengeId') challengeId: string) {
    return this.service.findByChallengeId(challengeId);
  }

  @Put(':challengeId')
  @ApiOperation({ summary: 'Atualiza a avaliação detalhada de um desafio' })
  @ApiParam({ name: 'challengeId', type: String })
  @ApiBody({ type: CreateDetailedScreeningDto })
  @ApiResponse({
    status: 200,
    description: 'Avaliação atualizada com sucesso',
    type: DetailedScreeningResponseDto,
  })
  update(
    @Param('challengeId') challengeId: string,
    @Body() dto: CreateDetailedScreeningDto,
  ) {
    return this.service.update(challengeId, dto);
  }

  @Delete(':challengeId')
  @ApiOperation({ summary: 'Remove avaliação detalhada de um desafio' })
  @ApiParam({ name: 'challengeId', type: String })
  @ApiResponse({ status: 200, description: 'Avaliação removida com sucesso' })
  delete(@Param('challengeId') challengeId: string) {
    return this.service.delete(challengeId);
  }
}
