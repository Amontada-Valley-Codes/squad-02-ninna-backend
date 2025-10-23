import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags, ApiOkResponse, ApiExtraModels, getSchemaPath } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { CompanySummaryDto } from './dto/company-summary.dto';

@ApiTags('Dashboard')
//@ApiExtraModels(CompanySummaryDto)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  // 🧍 Todos os usuários (paginado)
  @Get('users')
  @ApiOperation({ summary: 'Lista todos os usuários cadastrados' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async getAllUsers(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.dashboardService.getAllUsers(Number(page), Number(limit));
  }

  // 🧑‍💼 Usuários agrupados por empresa
  @Get('users/by-company')
  @ApiOperation({ summary: 'Lista todos os usuários agrupados por empresa cadastradas' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async getUsersPerCompany(
    @Query('page') page,
    @Query('limit') limit,
  ) {
    return this.dashboardService.getUsersPerCompany(Number(page), Number(limit));
  }

  // 🏢 Todas as empresas
  @Get('companies')
  @ApiOperation({ summary: 'Lista todas as empresas cadastradas' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async getCompanies(
    @Query('page') page,
    @Query('limit') limit,
  ) {
    return this.dashboardService.getCompanies(Number(page), Number(limit));
  }

 /* 🏢 Resumo das empresas (Nome, total de usuários, desafios ativos e concluídos)
  @Get('companies/summary')
  @ApiOperation({ summary: 'Resumo das empresas: nome, total de usuários, desafios ativos e concluídos' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({
    description: 'Resumo das empresas',
    schema: {
      type: 'object',
      properties: {
        total: { type: 'number', example: 50 },
        page: { type: 'number', example: 1 },
        limit: { type: 'number', example: 10 },
        data: {
          type: 'array',
          items: { $ref: getSchemaPath(CompanySummaryDto) },
        },
      },
    },
  })
  async getCompaniesSummary(
    @Query('page') page ,
    @Query('limit') limit,
  ) {
    return this.dashboardService.getCompanies(Number(page), Number(limit));
  }
  */

  // 💡 Todos os desafios criados (paginado)
  @Get('challenges')
  @ApiOperation({ summary: 'Lista todos os desafios criados' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async getAllChallenges(
    @Query('page') page ,
    @Query('limit') limit,
  ) {
    return this.dashboardService.getAllChallenges(Number(page), Number(limit));
  }

  // 🔓 Desafios públicos (paginado)
  @Get('challenges/public')
  @ApiOperation({ summary: 'Lista e contagem de desafios públicos' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async getPublicChallenges(
    @Query('page') page,
    @Query('limit') limit,
  ) {
    return this.dashboardService.getPublicChallenges(Number(page), Number(limit));
  }

  // 🔒 Desafios privados (paginado)
  @Get('challenges/private')
  @ApiOperation({ summary: 'Lista e contagem de desafios privados' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async getPrivateChallenges(
    @Query('page') page ,
    @Query('limit') limit,
  ) {
    return this.dashboardService.getPrivateChallenges(Number(page), Number(limit));
  }

  // 📆 Quantidade de desafios criados ao longo dos meses de um ano
  @Get('challenges/timeline')
  @ApiOperation({ summary: 'Retorna a quantidade de desafios criados por mês em um ano específico' })
  @ApiQuery({
    name: 'year',
    required: false,
    example: 2025,
    description: 'Ano para filtrar os desafios (padrão: ano atual)',
  })
  async getChallengesTimeline(@Query('year') year?: number) {
    return this.dashboardService.getChallengesTimeline(year);
  }
}
