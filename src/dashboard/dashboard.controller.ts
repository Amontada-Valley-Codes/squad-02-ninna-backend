import { Controller, Get, Query, Req } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { UserRole } from '@prisma/client';
import { Auth, User } from 'src/auth/guard/auth.decorator';

@ApiTags('Dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) { }

  // 👥 Usuários
  @Get('users')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR, UserRole.COMMON)
  @ApiOperation({ summary: 'Lista todos os usuários (filtrado por empresa se necessário)' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  async getAllUsers(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getAllUsers(page, limit, user);
  }

  @Get('users/by-company')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR, UserRole.COMMON)
  @ApiOperation({ summary: 'Lista usuários agrupados por empresa' })
  async getUsersPerCompany(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getUsersPerCompany(page, limit, user);
  }

  // 🏢 Empresas
  @Get('companies')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR, UserRole.COMMON)
  @ApiOperation({ summary: 'Lista empresas com total de usuários e desafios' })
  async getCompanies(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getCompanies(page, limit, user);
  }

  // 💡 Desafios
  @Get('challenges')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR, UserRole.COMMON)
  @ApiOperation({ summary: 'Lista todos os desafios (respeitando filtro por empresa)' })
  async getAllChallenges(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getAllChallenges(page, limit, user);
  }

  @Get('challenges/public')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR, UserRole.COMMON)
  @ApiOperation({ summary: 'Lista desafios públicos' })
  async getPublicChallenges(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getPublicChallenges(page, limit, user);
  }

  @Get('challenges/private')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR, UserRole.COMMON)
  @ApiOperation({ summary: 'Lista desafios internos' })
  async getPrivateChallenges(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getPrivateChallenges(page, limit, user);
  }

  @Get('challenges/timeline')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR, UserRole.COMMON)
  @ApiOperation({ summary: 'Mostra o total de desafios criados por mês' })
  async getChallengesTimeline(@Query('year') year: number, @User() user) {
    return this.dashboardService.getChallengesTimeline(user, year);
  }

  @Get('challenges/funnel')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR, UserRole.COMMON)
  @ApiOperation({ summary: 'Desafios por etapa do funil' })
  async getChallengesByFunnel(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getChallengesByFunnel(page, limit, user);
  }

  @Get('challenges/completed')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR, UserRole.COMMON)
  @ApiOperation({ summary: 'Desafios concluídos' })
  async getCompletedActivities(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getCompletedActivities(page, limit, user);
  }

  // 🚀 Startups
  @Get('startups')
  @Auth(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Lista startups cadastradas' })
  async getTotalStartups(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getTotalStartups(page, limit);
  }

  // 🔗 Matchs
  @Get('matchs')
  @Auth(UserRole.ADMIN, UserRole.MANAGER)
  @ApiOperation({ summary: 'Lista matchs entre startups e desafios' })
  async getTotalMatchs(@Query('page') page: number, @Query('limit') limit: number) {
    return this.dashboardService.getTotalMatchs(page, limit);
  }

  // 📊 POCs
  @Get('pocs')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR)
  @ApiOperation({ summary: 'Total de POCs realizadas' })
  async getPOCsCount(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getPOCsCount(page, limit, user);
  }

  // 💭 Ideias
  @Get('ideas')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR, UserRole.COMMON)
  @ApiOperation({ summary: 'Total de ideias submetidas' })
  async getIdeasCount(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getIdeasCount(page, limit, user);
  }

  // ⚙️ Desafios ativos
  @Get('challenges/active')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR, UserRole.COMMON)
  @ApiOperation({ summary: 'Total de desafios ativos' })
  async getActiveChallengesCount(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getActiveChallengesCount(page, limit, user);
  }

  // 👥 Total de usuários
  @Get('users/total')
  @Auth(UserRole.ADMIN, UserRole.MANAGER, UserRole.EVALUATOR, UserRole.COMMON)
  @ApiOperation({ summary: 'Total de usuários (filtrado por empresa se necessário)' })
  async getTotalUsersCount(@Query('page') page: number, @Query('limit') limit: number, @User() user) {
    return this.dashboardService.getTotalUsersCount(page, limit, user);
  }
}
