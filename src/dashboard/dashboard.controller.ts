import { Controller, Get, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ChallengesService } from 'src/challenges/challenges.service';


@ApiTags('Dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService,
    private readonly challengeService: ChallengesService,
) { }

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

  // ✅ Total de atividades concluídas (paginado e documentado)
  @Get('completed-activities')
  @ApiOperation({
    summary: 'Lista desafios concluídos (status EXPIRED ou INACTIVE) e mostra o total',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getCompletedActivities(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.dashboardService.getCompletedActivities(page, limit);
  }

  // ✅ Total de startups (paginado e documentado)
  @Get('startups')
  @ApiOperation({
    summary: 'Lista startups cadastradas e mostra o total geral',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getTotalStartups(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.dashboardService.getTotalStartups(page, limit);
  }

  // ✅ Total de matchs (paginado e documentado)
  @Get('matchs')
  @ApiOperation({
    summary: 'Lista conexões (matchs) entre startups e desafios e mostra o total de matchs',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getTotalMatchs(
    @Query('page') page,
    @Query('limit') limit,
  ) {
    return this.dashboardService.getTotalMatchs(page, limit);
  }


  // 📌Quantidade de desafios por etapa do funil

  @Get('count-by-stage')
  @ApiOperation({ summary: 'Retorna quantidade de desafios por etapa do funil' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Número da página (padrão 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Quantidade de itens por página (padrão 10)' })
  async countByStage(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return (this.challengeService as any).getChallengesByFunnel({ page, limit });
  }

  // 📌Quantidade de POCs realizadas
  @Get('pocs')
  @ApiOperation({ summary: 'Retorna a quantidade de POCs realizadas' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Número da página (padrão 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Quantidade de itens por página (padrão 10)' })
  async getPOCs(@Query('page') page = 1, @Query('limit') limit = 10) {
    return this.dashboardService.getPOCsCount({ page, limit });
  }

  // 📌Quantidade de ideias submetidas
  @Get('ideas')
  @ApiOperation({ summary: 'Retorna a quantidade de ideias submetidas' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async getIdeas(@Query('page') page = 1, @Query('limit') limit = 10) {
    return this.dashboardService.getIdeasCount({ page, limit });
  }

  // 💡Quantidade de desafios ativos
  @Get('challenges/active')
  @ApiOperation({ summary: 'Retorna a quantidade de desafios ativos' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async getActiveChallenges(@Query('page') page = 1, @Query('limit') limit = 10) {
    return this.dashboardService.getActiveChallengesCount({ page, limit });
  }

  // 🧑‍💼Quantidade total de usuários da empresa
  @Get('users/total')
  @ApiOperation({ summary: 'Retorna a quantidade total de usuários da empresa' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async getTotalUsers(@Query('page') page = 1, @Query('limit') limit = 10) {
    return this.dashboardService.getTotalUsersCount({ page, limit });
  }
  
}
