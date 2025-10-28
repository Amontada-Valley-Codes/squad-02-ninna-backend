import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { ChallengesService } from 'src/challenges/challenges.service';

/**
 * Controlador responsável por fornecer dados consolidados para o Dashboard.
 * Inclui informações sobre usuários, empresas, desafios, startups e métricas gerais.
 */
@ApiTags('Dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(
    private readonly dashboardService: DashboardService,
    private readonly challengeService: ChallengesService,
  ) { }

  // 👥 Usuários
  @Get('users')
  @ApiOperation({ summary: 'Lista todos os usuários cadastrados (paginado)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1, description: 'Número da página' })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10, description: 'Quantidade por página' })
  async getAllUsers(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getAllUsers(page, limit);
  }

  @Get('users/by-company')
  @ApiOperation({ summary: 'Lista usuários agrupados por empresa (paginado)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getUsersPerCompany(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getUsersPerCompany(page, limit);
  }

  @Get('users/total')
  @ApiOperation({ summary: 'Retorna a quantidade total de usuários (por empresa ou geral)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getTotalUsers(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getTotalUsersCount(page, limit);
  }

  // 🏢 Empresas
  @Get('companies')
  @ApiOperation({ summary: 'Lista todas as empresas cadastradas (paginado)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getCompanies(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getCompanies(page, limit);
  }

  // 💡 Desafios
  @Get('challenges')
  @ApiOperation({ summary: 'Lista todos os desafios criados (paginado)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getAllChallenges(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getAllChallenges(page, limit);
  }

  @Get('challenges/public')
  @ApiOperation({ summary: 'Lista e conta os desafios públicos (paginado)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getPublicChallenges(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getPublicChallenges(page, limit);
  }

  @Get('challenges/private')
  @ApiOperation({ summary: 'Lista e conta os desafios privados (paginado)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getPrivateChallenges(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getPrivateChallenges(page, limit);
  }

  @Get('challenges/active')
  @ApiOperation({ summary: 'Retorna a quantidade de desafios ativos' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getActiveChallenges(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getActiveChallengesCount(page, limit);
  }

  @Get('challenges/timeline')
  @ApiOperation({ summary: 'Retorna a quantidade de desafios criados por mês em um ano específico' })
  @ApiQuery({ name: 'year', required: false, type: Number, example: 2025, description: 'Ano de referência' })
  async getChallengesTimeline(@Query('year') year: number) {
    return this.dashboardService.getChallengesTimeline(year);
  }

  // 📊 Métricas gerais
  @Get('completed-activities')
  @ApiOperation({ summary: 'Lista desafios concluídos (status EXPIRED ou INACTIVE) e retorna o total' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getCompletedActivities(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getCompletedActivities(page, limit);
  }

  @Get('startups')
  @ApiOperation({ summary: 'Lista startups cadastradas e retorna o total geral' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getTotalStartups(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getTotalStartups(page, limit);
  }

  @Get('matchs')
  @ApiOperation({ summary: 'Lista conexões (matchs) entre startups e desafios e retorna o total' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getTotalMatchs(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getTotalMatchs(page, limit);
  }

  @Get('count-by-stage')
  @ApiOperation({ summary: 'Retorna a quantidade de desafios por etapa do funil (pipeline)' })
  async countByStage() {
    return (this.challengeService as any).getChallengesByFunnel({});
  }

  @Get('pocs')
  @ApiOperation({ summary: 'Retorna a quantidade de POCs realizadas (paginado)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getPOCs(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getPOCsCount(page, limit);
  }

  @Get('ideas')
  @ApiOperation({ summary: 'Retorna a quantidade de ideias submetidas (paginado)' })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getIdeas(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getIdeasCount(page, limit);
  }
}
