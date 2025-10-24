import { Controller, Get, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('Dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) { }

  // 🧍 Todos os usuários (paginado)
  @Get('users')
  @ApiOperation({ summary: 'Lista todos os usuários cadastrados' })
  @ApiQuery({ name: 'page', required: false, example: 1, description: 'Página atual', schema: { default: 1 } })
  @ApiQuery({ name: 'limit', required: false, example: 10, description: 'Limite por página', schema: { default: 10 } })
  async getAllUsers(
    @Query('page') page: number,
    @Query('limit') limit: number,
  ) {
    return this.dashboardService.getAllUsers(page, limit);
  }

  // 🧑‍💼 Usuários agrupados por empresa
  @Get('users/by-company')
  @ApiOperation({ summary: 'Lista todos os usuários agrupados por empresa' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async getUsersPerCompany(
    @Query('page') page: number,
    @Query('limit') limit: number,
  ) {
    return this.dashboardService.getUsersPerCompany(page, limit);
  }

  // 🏢 Todas as empresas
  @Get('companies')
  @ApiOperation({ summary: 'Lista todas as empresas cadastradas' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async getCompanies(
    @Query('page') page: number,
    @Query('limit') limit: number,
  ) {
    return this.dashboardService.getCompanies(page, limit);
  }

  // 💡 Todos os desafios criados (paginado)
  @Get('challenges')
  @ApiOperation({ summary: 'Lista todos os desafios criados' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async getAllChallenges(
    @Query('page') page: number,
    @Query('limit') limit: number,
  ) {
    return this.dashboardService.getAllChallenges(page, limit);
  }

  // 🔓 Desafios públicos
  @Get('challenges/public')
  @ApiOperation({ summary: 'Lista e contagem de desafios públicos' })
  async getPublicChallenges(
    @Query('page') page: number,
    @Query('limit') limit: number,
  ) {
    return this.dashboardService.getPublicChallenges(page, limit);
  }

  // 🔒 Desafios privados
  @Get('challenges/private')
  @ApiOperation({ summary: 'Lista e contagem de desafios privados' })
  async getPrivateChallenges(
    @Query('page') page: number,
    @Query('limit') limit: number,
  ) {
    return this.dashboardService.getPrivateChallenges(page, limit);
  }

  // 📆 Timeline de desafios
  @Get('challenges/timeline')
  @ApiOperation({ summary: 'Retorna a quantidade de desafios criados por mês em um ano específico' })
  @ApiQuery({ name: 'year', required: false, example: 2025, description: 'Ano (padrão: atual)' })
  async getChallengesTimeline(@Query('year') year: number) {
    return this.dashboardService.getChallengesTimeline(year);
  }
}
