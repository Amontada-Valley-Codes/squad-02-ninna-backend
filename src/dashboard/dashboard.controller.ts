import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { Auth, User } from 'src/auth/guard/auth.decorator';
import { ChallengeExpiringSoonItemDto } from './dto/challenges-expiring-soon-response.dto';

@ApiTags('Dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  // 👥 USUÁRIOS
  @Get('users')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Listar usuários',
    description:
      'Retorna uma lista paginada de usuários. Se o usuário autenticado não for ADMIN, os resultados são filtrados pela empresa vinculada.',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    example: 1,
    description: 'Número da página (ex: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    example: 10,
    description: 'Quantidade de registros por página (ex: 10)',
  })
  @ApiResponse({ status: 200, description: 'Lista de usuários retornada com sucesso.' })
  async getAllUsers(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getAllUsers(page, limit, user);
  }

  @Get('users/by-company')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Usuários agrupados por empresa',
    description: 'Retorna uma listagem de usuários agrupados pela respectiva empresa.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1, description: 'Número da página (ex: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10, description: 'Quantidade de registros por página (ex: 10)' })
  async getUsersPerCompany(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getUsersPerCompany(page, limit, user);
  }

  @Get('users/total')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Total de usuários',
    description:
      'Retorna o total de usuários cadastrados. Caso o usuário autenticado não seja ADMIN, o resultado é filtrado por empresa.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1, description: 'Número da página (ex: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10, description: 'Quantidade de registros por página (ex: 10)' })
  async getTotalUsersCount(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getTotalUsersCount(page, limit, user);
  }

  // 🏢 EMPRESAS
  @Get('companies')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Listar empresas',
    description: 'Retorna empresas com contagem de usuários e desafios associados.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1, description: 'Número da página (ex: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10, description: 'Quantidade de registros por página (ex: 10)' })
  async getCompanies(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getCompanies(page, limit, user);
  }

  // 💡 DESAFIOS
  @Get('challenges')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Listar desafios',
    description: 'Retorna uma lista de desafios (filtrados por empresa, se aplicável).',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1, description: 'Número da página (ex: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10, description: 'Quantidade de registros por página (ex: 10)' })
  async getAllChallenges(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getAllChallenges(page, limit, user);
  }

  @Get('challenges/public')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Desafios públicos',
    description: 'Retorna apenas desafios marcados como públicos (visíveis a todos os usuários).',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1, description: 'Número da página (ex: 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10, description: 'Quantidade de registros por página (ex: 10)' })
  async getPublicChallenges(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getPublicChallenges(page, limit, user);
  }

  @Get('challenges/private')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Desafios internos',
    description: 'Retorna desafios internos (visíveis apenas dentro da organização).',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getPrivateChallenges(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getPrivateChallenges(page, limit, user);
  }

  @Get('challenges/timeline')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Timeline de desafios',
    description: 'Mostra o número de desafios criados mês a mês em um determinado ano.',
  })
  @ApiQuery({ name: 'year', required: true, type: Number, example: 2025, description: 'Ano de referência (ex: 2025)' })
  async getChallengesTimeline(@Query('year') year: number, @User() user) {
    return this.dashboardService.getChallengesTimeline(user, year);
  }

  @Get('challenges/funnel')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Desafios por etapa do funil',
    description: 'Agrupa os desafios por estágio do funil (ex: Ideação, Validação, Execução, etc).',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getChallengesByFunnel(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getChallengesByFunnel(page, limit, user);
  }

  @Get('challenges/completed')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Desafios concluídos',
    description: 'Retorna todos os desafios que foram finalizados.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getCompletedActivities(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getCompletedActivities(page, limit, user);
  }

  @Get('challenges/active')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Desafios ativos',
    description: 'Retorna o total de desafios com status ativo.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getActiveChallengesCount(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getActiveChallengesCount(page, limit, user);
  }

  // 🚀 STARTUPS
  @Get('startups')
  @Auth('ADMIN', 'MANAGER')
  @ApiOperation({
    summary: 'Listar startups',
    description: 'Retorna uma lista paginada de startups cadastradas no sistema.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getTotalStartups(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getTotalStartups(page, limit);
  }

  // 🔗 MATCHS
  @Get('matchs')
  @Auth('ADMIN', 'MANAGER')
  @ApiOperation({
    summary: 'Listar matchs',
    description: 'Retorna todos os matchs realizados entre startups e desafios.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getTotalMatchs(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getTotalMatchs(page, limit);
  }

  // 📊 POCs
  @Get('pocs')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Total de POCs',
    description: 'Retorna o número total de Provas de Conceito (POCs) realizadas.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getPOCsCount(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getPOCsCount(page, limit, user);
  }

  // 💭 IDEIAS
  @Get('ideas')
  @Auth('ADMIN', 'MANAGER', 'EVALUATOR')
  @ApiOperation({
    summary: 'Total de ideias',
    description: 'Retorna o total de ideias submetidas no sistema.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async getIdeasCount(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getIdeasCount(page, limit, user);
  }

   /**
   * 🔹 Retorna todos os desafios que expiram dentro de 7 dias.
   */
  @Get('expiring-soon')
  @ApiOperation({
    summary: 'Listar desafios próximos do vencimento',
    description:
      'Retorna os desafios cuja data de término (`endDate`) está dentro dos próximos 7 dias. ' +
      'Usuários ADMIN veem todos os desafios; demais usuários veem apenas os da sua empresa.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1, description: 'Número da página (paginação).' })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10, description: 'Quantidade de registros por página.' })
  @ApiResponse({
    status: 200,
    description: 'Lista de desafios próximos do vencimento retornada com sucesso.',
    type: ChallengeExpiringSoonItemDto
  })
  @ApiResponse({ status: 403, description: 'Usuário não autorizado.' })
  @ApiResponse({ status: 500, description: 'Erro interno no servidor.' })
  async getChallengesExpiringSoon(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @User() user: any,
  ) {
    return this.dashboardService.getChallengesExpiringSoon(page, limit, user);
  }
}
