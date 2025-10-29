import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  Put,
  ForbiddenException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { StartupService } from './startup.service';
import { CreateStartupDto } from './dto/create-startup.dto';
import { UpdateStartupDto } from './dto/update-startup.dto';
import { ApiBody, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Segment, Technology } from '@prisma/client';
import { StartupResponseDto } from './dto/startup-response.dto';
import { CreateStartupAndUserDto } from './dto/create-startup-and-user.dto';
import { Auth, User } from 'src/auth/guard/auth.decorator';
import { CreateStartupWithUserResponseDto } from './dto/create-startup-with-user-response.dto';

@ApiTags('Startups')
@Controller('startup')
export class StartupController {
  constructor(private readonly startupService: StartupService) { }

  @Post()
  @ApiOperation({ summary: 'Cria uma nova startup' })
  @ApiResponse({
    status: 201,
    description: 'Startup criada com sucesso.',
    type: StartupResponseDto,
  })
  @ApiResponse({
    status: 409,
    description: 'CNPJ já vinculado a uma startup.',
  })
  async create(
    @Body() createStartupDto: CreateStartupDto,
  ): Promise<StartupResponseDto> {
    return this.startupService.create(createStartupDto);
  }


  @Get()
  @ApiResponse({
    status: 200,
    description: 'Lista paginada de startups retornada com sucesso.',
    type: [StartupResponseDto],
  })
  @ApiOperation({
    summary: 'Listar startups com paginação',
    description:
      'Retorna uma lista de startups, podendo informar número da página e limite de itens por página.',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    example: 1,
    description: 'Número da página (padrão: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    example: 10,
    description: 'Quantidade de itens por página (padrão: 10)',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista paginada de startups retornada com sucesso.',
    // se você tiver um DTO de resposta, pode usar `type: StartupDto`
  })
  @ApiResponse({ status: 400, description: 'Parâmetros inválidos.' })
  async findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;

    return await this.startupService.findAll(pageNumber, limitNumber);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca uma startup pelo ID' })
  @ApiResponse({
    status: 200,
    description: 'Startup encontrada.',
    type: StartupResponseDto,
  })
  @ApiResponse({ status: 404, description: 'ID não localizado.' })
  async findOne(@Param('id') id: string): Promise<StartupResponseDto> {
    return this.startupService.findOne(id);
  }

  @Get('filter/segment')
  @ApiOperation({ summary: 'Filtra startups por segmento' })
  @ApiQuery({
    name: 'segment',
    required: true,
    description: 'Segmento da startup',
    enum: Segment,
    example: Segment.AI,
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de startups filtradas por segmento.',
    type: [StartupResponseDto],
  })
  async segmentFilter(
    @Query('segment') segment: Segment,
  ): Promise<StartupResponseDto[]> {
    return this.startupService.segmentFilter(segment);
  }

  @Get('filter/technology')
  @ApiOperation({ summary: 'Filtra startups por tecnologias' })
  @ApiQuery({
    name: 'technologies',
    required: true,
    description: 'Array de tecnologias (pode ser passado como lista separada por vírgulas)',
    enum: Technology,
    isArray: true,
    example: ['AI', 'IOT'],
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de startups que utilizam ao menos uma das tecnologias informadas.',
    type: [StartupResponseDto],
  })
  async technologyFilter(
    @Query('technologies') technologies: string | string[],
  ): Promise<StartupResponseDto[]> {
    const techArray = Array.isArray(technologies)
      ? technologies
      : (technologies || '').split(',');

    const parsedTechs = techArray.filter(
      (t): t is Technology =>
        Object.values(Technology).includes(t as Technology),
    );

    return this.startupService.technologyFilter(parsedTechs);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualiza uma startup pelo ID' })
  @ApiResponse({
    status: 200,
    description: 'Startup atualizada com sucesso.',
    type: StartupResponseDto,
  })
  @ApiResponse({ status: 404, description: 'ID não localizado.' })
  async update(
    @Param('id') id: string,
    @Body() updateStartupDto: UpdateStartupDto,
  ): Promise<StartupResponseDto> {
    return this.startupService.update(id, updateStartupDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove uma startup pelo ID' })
  @ApiResponse({
    status: 200,
    description: 'Startup removida com sucesso.',
    type: StartupResponseDto,
  })
  @ApiResponse({ status: 404, description: 'ID não localizado.' })
  async remove(@Param('id') id: string): Promise<{ message: string }> {
    await this.startupService.remove(id);
    return { message: 'Startup removida com sucesso.' };
  }

  @Post('create/user')
  @Auth('ADMIN')
  @ApiOperation({ summary: 'Cria uma startup e o usuário principal' })
  @ApiBody({ type: CreateStartupAndUserDto })
  @ApiResponse({ status: 201, description: 'Startup criada com sucesso', type: CreateStartupWithUserResponseDto })
  @ApiResponse({ status: 403, description: 'Usuário não tem permissão (não é Admin)' })
  @ApiResponse({ status: 409, description: 'Startup ou usuário já existe' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async createStartup(
    @User('sub') user: string,
    @Body() dto: CreateStartupAndUserDto,
  ) {

    return await this.startupService.createStartupWithUser(user, dto);

  }
}
