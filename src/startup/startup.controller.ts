import { Controller, Get, Post, Body, Param, Delete, Query, Put } from '@nestjs/common';
import { StartupService } from './startup.service';
import { CreateStartupDto } from './dto/create-startup.dto';
import { UpdateStartupDto } from './dto/update-startup.dto';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Segment, Technology } from '@prisma/client';

@ApiTags('Startups')
@Controller('startup')
export class StartupController {
  constructor(private readonly startupService: StartupService) { }

  @Post()
  @ApiOperation({ summary: 'Cria uma nova startup' })
  @ApiResponse({ status: 201, description: 'Startup criada com sucesso.' })
  @ApiResponse({ status: 409, description: 'CNPJ já vinculado a uma startup.' })
  async create(@Body() createStartupDto: CreateStartupDto) {
    return this.startupService.create(createStartupDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retorna todas as startups' })
  @ApiResponse({ status: 200, description: 'Lista de startups.' })
  async findAll() {
    return this.startupService.findAll();
  }

  @Get('filter/segment')
  @ApiOperation({ summary: 'Filtra startups por segmento' })
  @ApiQuery({
    name: 'segment',
    required: true,
    description: 'Segmento da startup',
    enum: Segment, // 🔑 gera um drop-down no Swagger
    example: Segment.AI,
  })
  @ApiResponse({ status: 200, description: 'Lista de startups filtradas por segmento.' })
  async segmentFilter(@Query('segment') segment: string) {
    return this.startupService.segmentFilter(segment);
  }

  @Get('filter/technology')
  @ApiOperation({ summary: 'Filtra startups por tecnologias' })
  @ApiQuery({
    name: 'technologies',
    required: true,
    description: 'Array de tecnologias',
    enum: Technology, // 🔑 gera drop-down com valores do enum Prisma
    isArray: true,
    example: ['AI', 'IOT'], // ⚠️ use IOT, não IoT
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de startups que usam ao menos uma das tecnologias.',
  })
  async technologyFilter(
    @Query('technologies') technologies: string | string[],
  ) {
    const techArray = Array.isArray(technologies)
      ? technologies
      : (technologies || '').split(',');

    // ✅ valida se o valor está no enum
    const parsedTechs = techArray.filter(
      (t): t is Technology => Object.values(Technology).includes(t as Technology),
    );

    return this.startupService.technologyFilter(parsedTechs);
  }

  // @Get('filter/problem')
  // @ApiOperation({ summary: 'Filtra startups pelos problemas que resolvem' })
  // @ApiQuery({ name: 'problems', required: true, description: 'Array de problemas', type: [String], example: ['Falta de engajamento'] })
  // @ApiResponse({ status: 200, description: 'Lista de startups que resolvem ao menos um dos problemas.' })
  // async filterProblemItSolves(@Query('problems') problems: string | string[]) {
  //   const problemsArray = Array.isArray(problems)
  //     ? problems
  //     : (problems || '').split(',');
  //   return this.startupService.filterProblemItSolves(problemsArray);
  // }


  // @Get(':id')
  // @ApiOperation({ summary: 'Busca uma startup pelo ID' })
  // @ApiResponse({ status: 200, description: 'Startup encontrada.' })
  // @ApiResponse({ status: 404, description: 'ID não localizado.' })
  // async findOne(@Param('id') id: string) {
  //   return this.startupService.update(id, {}); // ou criar método findOne no service se preferir
  // }

  @Put(':id')
  @ApiOperation({ summary: 'Atualiza uma startup pelo ID' })
  @ApiResponse({ status: 200, description: 'Startup atualizada com sucesso.' })
  @ApiResponse({ status: 404, description: 'ID não localizado.' })
  async update(@Param('id') id: string, @Body() updateStartupDto: UpdateStartupDto) {
    return this.startupService.update(id, updateStartupDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove uma startup pelo ID' })
  @ApiResponse({ status: 200, description: 'Startup removida com sucesso.' })
  @ApiResponse({ status: 404, description: 'ID não localizado.' })
  async remove(@Param('id') id: string) {
    return this.startupService.remove(id);
  }
}
