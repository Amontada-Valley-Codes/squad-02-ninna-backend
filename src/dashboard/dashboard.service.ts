import { Injectable } from '@nestjs/common';
import { FunnelStage, ChallengeStatus, Visibility, ConnectionStatus } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) { }

  /**
   * Retorna todos os usuários paginados.
   */
  async getAllUsers(page: number, limit: number, user) {
    const skip = (page - 1) * limit;

    const where: any = {};
    if (user?.role !== 'ADMIN' && user?.companyId) where.companyId = user.companyId;

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({ skip, take: limit, where, include: { company: true } }),
      this.prisma.user.count({ where }),
    ]);

    const sanitized = users.map(({ password, ...u }) => u);
    return { total, page: page, limit: limit, data: sanitized };
  }

  /**
   * Retorna a quantidade de usuários por empresa.
   */
  async getUsersPerCompany(user) {
    if (!user?.companyId && user?.role !== 'ADMIN') {
      throw new Error('Usuário não possui empresa associada.');
    }

    const where: any = {};
    if (user?.role !== 'ADMIN') {
      where.id = user.companyId;
    }

    const companies = await this.prisma.company.findMany({
      where,
      include: { users: true },
    });

    const data = companies.map((company) => ({
      companyId: company.id,
      companyName: company.name,
      totalUsers: company.users.length,
      users: company.users.map(({ password, ...u }) => u), // remove password
    }));

    const total = companies.length;

    return { total, data };
  }

  /**
   * Retorna estatísticas de empresas (usuários e desafios).
   */
  async getCompanies(page: number, limit: number, user) {
    const skip = (page - 1) * limit;

    const where: any = {};
    if (user?.role !== 'ADMIN' && user?.companyId) where.id = user.companyId;

    const [companies, total] = await Promise.all([
      this.prisma.company.findMany({
        skip,
        take: limit,
        where,
        select: {
          name: true,
          users: { select: { id: true } },
          challenges: { select: { id: true, funnelStage: true } },
        },
      }),
      this.prisma.company.count({ where }),
    ]);

    const data = companies.map((company) => {
      const totalUsers = company.users.length;
      const activeChallenges = company.challenges.filter(
        (c) => c.funnelStage !== FunnelStage.EXPERIMENTATION,
      ).length;
      const completedChallenges = company.challenges.filter(
        (c) => c.funnelStage === FunnelStage.EXPERIMENTATION,
      ).length;
      return { name: company.name, totalUsers, activeChallenges, completedChallenges };
    });

    return { total, page: page, limit: limit, data };
  }

  /**
   * Retorna todos os desafios (paginado).
   */
  async getAllChallenges(page: number, limit: number, user) {
    const skip = (page - 1) * limit;

    const where: any = {};
    if (user?.role !== 'ADMIN' && user?.companyId) where.companyId = user.companyId;

    const [data, total] = await Promise.all([
      this.prisma.challenge.findMany({ skip, take: limit, where }),
      this.prisma.challenge.count({ where }),
    ]);

    return { total, page: page, limit: limit, data };
  }

  /**
   * Retorna apenas desafios públicos (paginado).
   */
  async getPublicChallenges(page: number, limit: number, user) {
    const skip = (page - 1) * limit;

    const where: any = { visibility: Visibility.PUBLIC };
    if (user?.role !== 'ADMIN' && user?.companyId) where.companyId = user.companyId;

    const [data, total] = await Promise.all([
      this.prisma.challenge.findMany({ skip, take: limit, where }),
      this.prisma.challenge.count({ where }),
    ]);

    return { total, page: page, limit: limit, data };
  }

  /**
   * Retorna apenas desafios internos (paginado).
   */
  async getPrivateChallenges(page: number, limit: number, user) {
    const skip = (page - 1) * limit;

    const where: any = { visibility: Visibility.INTERNAL };
    if (user?.role !== 'ADMIN' && user?.companyId) where.companyId = user.companyId;

    const [data, total] = await Promise.all([
      this.prisma.challenge.findMany({ skip, take: limit, where }),
      this.prisma.challenge.count({ where }),
    ]);

    return { total, page: page, limit: limit, data };
  }

  /**
   * Retorna total de desafios criados por mês em um ano.
   */
  async getChallengesTimeline(year: number, user) {
    const parsedYear = Number(year);
    const currentYear = !isNaN(parsedYear) && parsedYear > 1900 ? parsedYear : new Date().getFullYear();

    const startDate = new Date(`${currentYear}-01-01T00:00:00.000Z`);
    const endDate = new Date(`${currentYear + 1}-01-01T00:00:00.000Z`);

    const where: any = { createdAt: { gte: startDate, lt: endDate } };
    if (user?.role !== 'ADMIN' && user?.companyId) where.companyId = user.companyId;

    const challenges = await this.prisma.challenge.findMany({ where, select: { createdAt: true } });

    const months = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
    ];

    const monthly = months.map((name, i) => ({
      month: i + 1,
      monthName: name,
      totalChallenges: challenges.filter(c => new Date(c.createdAt).getMonth() === i).length,
    }));

    const totalChallenges = monthly.reduce((acc, m) => acc + m.totalChallenges, 0);

    return { year: currentYear, totalChallenges, monthly };
  }

  /**
   * Retorna desafios concluídos (status EXPIRED/INACTIVE).
   */
  async getCompletedActivities(page: number, limit: number, user) {
    const skip = (page - 1) * limit;

    const where: any = { status: { in: [ChallengeStatus.EXPIRED, ChallengeStatus.INACTIVE] } };
    if (user?.role !== 'ADMIN' && user?.companyId) where.companyId = user.companyId;

    const [data, total] = await Promise.all([
      this.prisma.challenge.findMany({
        skip,
        take: limit,
        where,
        select: { id: true, name: true, status: true, createdAt: true, updatedAt: true },
      }),
      this.prisma.challenge.count({ where }),
    ]);

    return { total, page: page, limit: limit, data };
  }

  /**
   * Retorna startups cadastradas (paginado).
   */
  async getTotalStartups(page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.startup.findMany({
        skip,
        take: limit,
        select: { id: true, name: true, createdAt: true },
      }),
      this.prisma.startup.count(),
    ]);

    return { total, page: page, limit: limit, data };
  }

  /**
   * Retorna total de matchs entre startups e desafios.
   */
  async getTotalMatchs(page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.challengeStartupConnection.findMany({
        skip,
        take: limit,
        select: { id: true, challengeId: true, startupId: true, createdAt: true },
      }),
      this.prisma.challengeStartupConnection.count(),
    ]);

    return { total, page: page, limit: limit, data };
  }

  /**
   * Retorna quantidade de desafios por etapa do funil.
   */
  async getChallengesByFunnel(page: number, limit: number, user) {
    const skip = (page - 1) * limit;

    const where: any = {};
    if (user?.role !== 'ADMIN' && user?.companyId) where.companyId = user.companyId;

    // Pega a contagem de desafios agrupados por etapa existentes
    const allStages = await this.prisma.challenge.groupBy({
      by: ['funnelStage'],
      where,
      _count: { id: true },
    });

    // Lista de todas as etapas possíveis
    const funnelStages = Object.values(FunnelStage);

    // Garante que todas as etapas estejam presentes
    const completeData = funnelStages.map((stage) => {
      const found = allStages.find((s) => s.funnelStage === stage);
      return { stage, total: found ? found._count.id : 0 };
    });

    // Aplica paginação manual
    const paginated = completeData.slice(skip, skip + limit);

    return { total: completeData.length, page: page, limit: limit, data: paginated };
  }

  /**
   * Retorna quantidade de POCs realizadas.
   */
  async getPOCsCount(user) {
    const where: any = { status: ConnectionStatus.POC_INVITATION };
    if (user?.role !== 'ADMIN' && user?.companyId) where.companyId = user.companyId;

    const total = await this.prisma.challengeStartupConnection.count({ where });
    return { total };
  }

  /**
   * Retorna quantidade de ideias submetidas.
   */
  async getIdeasCount(user) {
    const where: any = {};
    if (user?.role !== 'ADMIN' && user?.companyId) where.companyId = user.companyId;

    const total = await this.prisma.idea.count({ where });
    return { total };
  }

  /**
   * Retorna quantidade de desafios ativos.
   */
  async getActiveChallengesCount(user: any) {
    // Condição base: apenas desafios ativos
    const where: any = { status: ChallengeStatus.ACTIVE };

    // Restringe por empresa caso o usuário não seja ADMIN
    if (user && typeof user === 'object') {
      if (user.role !== 'ADMIN' && user.companyId) {
        where.companyId = user.companyId;
      }
    }

    try {
      // Consulta segura ao banco de dados
      const total = await this.prisma.challenge.count({ where });
      return { total };
    } catch (error) {
      console.error('Erro ao contar desafios ativos:', error);
      throw new Error('Não foi possível obter o total de desafios ativos.');
    }
  }

  /**
   * Retorna quantidade total de usuários.
   */
  async getTotalUsersCount(page: number, limit: number, user) {
    const where: any = {};
    if (user?.role !== 'ADMIN' && user?.companyId) where.companyId = user.companyId;

    const total = await this.prisma.user.count({ where });
    const data = [{ name: 'Total de Usuários', total }];
    return { total, page, limit, data };
  }

  /**
   * Retorna desafios que expiram em até 7 dias.
   */
  async getChallengesExpiringSoon(page: number, limit: number, user) {
    const skip = (page - 1) * limit;

    const now = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(now.getDate() + 7);

    if (!user?.companyId) {
      throw new Error('Usuário não possui empresa associada.');
    }

    const where: any = {
      companyId: user.companyId,
      endDate: {
        gte: now,
        lte: nextWeek,
      },
    };

    // Busca os desafios e o total em paralelo
    const [challenges, total] = await Promise.all([
      this.prisma.challenge.findMany({
        skip,
        take: limit,
        where,
        orderBy: { endDate: 'asc' },
        select: {
          name: true,
          endDate: true,
          status: true,
        },
      }),
      this.prisma.challenge.count({ where }),
    ]);

    return { total, page: page, limit: limit, data: challenges };
  }

}
