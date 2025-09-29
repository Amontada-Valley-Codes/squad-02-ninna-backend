import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { IdeaService } from './idea.service';
import { CreateIdeaDto } from './dto/create-idea.dto';
import { UpdateIdeaDto } from './dto/update-idea.dto';
import { Auth } from 'src/auth/guard/auth.decorator';
import { User } from 'src/auth/guard/auth.decorator';

@ApiTags('ideas')
@Controller('ideas')
export class IdeaController {
  constructor(private readonly ideaService: IdeaService) {}

  @Post()
  @Auth('COMMON', 'MANAGER', 'EVALUATOR')
  @ApiOperation({ summary: 'Cria uma nova ideia para um desafio' })
  async create(
    @Body() dto: CreateIdeaDto,
    @User('sub') userId: string,
    @User('companyId') companyId: string,
  ) {
    return this.ideaService.create(dto, userId, companyId);
  }

  @Get('challenge/:challengeId')
  @ApiOperation({ summary: 'Lista todas as ideias de um desafio' })
  async findByChallenge(@Param('challengeId') challengeId: string) {
    return this.ideaService.findByChallenge(challengeId);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualiza uma ideia existente' })
  async update(@Param('id') id: string, @Body() dto: UpdateIdeaDto) {
    return this.ideaService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove uma ideia' })
  async remove(@Param('id') id: string) {
    return this.ideaService.remove(id);
  }
}
