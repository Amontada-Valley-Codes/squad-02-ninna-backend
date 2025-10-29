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
        const where =
            user.role === 'ADMIN'
                ? {}
                : { companyId: user.companyId ?? undefined };

        const [users, total] = await Promise.all([
            this.prisma.user.findMany({
                skip,
                take: limit,
                where,
                include: { company: true },
            }),
            this.prisma.user.count({ where }),
        ]);

        const sanitized = users.map(({ password, ...u }) => u);
        return { total, page, limit, data: sanitized };
    }

    /**
     * Retorna a quantidade de usuários por empresa.
     */
    async getUsersPerCompany(page: number, limit: number, user) {
        // Garante que page e limit sejam válidos
        const safePage = Math.max(page || 1, 1);
        const safeLimit = Math.max(limit || 10, 1);
        const skip = (safePage - 1) * safeLimit;

        // Filtro seguro de empresa
        let where: any = {};

        // Se o usuário não for ADMIN e tiver uma empresa associada
        if (user?.role !== 'ADMIN' && user?.companyId) {
            where.id = user.companyId;
        }

        // Busca as empresas e o total em paralelo
        const [companies, total] = await Promise.all([
            this.prisma.company.findMany({
                skip,
                take: safeLimit,
                where,
                include: { users: true },
            }),
            this.prisma.company.count({ where }),
        ]);

        // Mapeia o retorno removendo o campo 'password' dos usuários
        const data = companies.map((company) => ({
            companyId: company.id,
            companyName: company.name,
            totalUsers: company.users.length,
            users: company.users.map(({ password, ...u }) => u), // remove o campo sensível
        }));

        // Retorno estruturado e seguro
        return { total, page: safePage, limit: safeLimit, data };
    }


    /**
     * Retorna estatísticas de empresas (usuários e desafios).
     */
    async getCompanies(page: number, limit: number, user) {
        const skip = (page - 1) * limit;
        const where =
            user.role === 'ADMIN'
                ? {}
                : { id: user.companyId ?? undefined };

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

        return { total, page, limit, data };
    }

    /**
     * Retorna todos os desafios (paginado).
     */
    async getAllChallenges(page: number, limit: number, user) {
        const skip = (page - 1) * limit;
        const where =
            user.role === 'ADMIN'
                ? {}
                : { companyId: user.companyId ?? undefined };

        const [data, total] = await Promise.all([
            this.prisma.challenge.findMany({ skip, take: limit, where }),
            this.prisma.challenge.count({ where }),
        ]);

        return { total, page, limit, data };
    }

    /**
     * Retorna apenas desafios públicos (paginado).
     */
    async getPublicChallenges(page: number, limit: number, user) {
        const skip = (page - 1) * limit;
        const where = {
            visibility: Visibility.PUBLIC,
            ...(user.role === 'ADMIN' ? {} : { companyId: user.companyId ?? undefined }),
        };

        const [data, total] = await Promise.all([
            this.prisma.challenge.findMany({ skip, take: limit, where }),
            this.prisma.challenge.count({ where }),
        ]);

        return { total, page, limit, data };
    }


    /**
     * Retorna apenas desafios internos (paginado).
     */
    async getPrivateChallenges(page: number, limit: number, user) {
        const skip = (page - 1) * limit;
        const where = {
            visibility: Visibility.INTERNAL,
            ...(user.role === 'ADMIN' ? {} : { companyId: user.companyId ?? undefined }),
        };

        const [data, total] = await Promise.all([
            this.prisma.challenge.findMany({ skip, take: limit, where }),
            this.prisma.challenge.count({ where }),
        ]);

        return { total, page, limit, data };
    }

    /**
     * Retorna total de desafios criados por mês em um ano.
     */
    async getChallengesTimeline(year: number, user) {
        // Garante que o ano seja um número válido
        const parsedYear = Number(year);
        const currentYear = !isNaN(parsedYear) && parsedYear > 1900 ? parsedYear : new Date().getFullYear();

        const startDate = new Date(`${currentYear}-01-01T00:00:00.000Z`);
        const endDate = new Date(`${currentYear + 1}-01-01T00:00:00.000Z`);

        const where = {
            createdAt: {
                gte: startDate,
                lt: endDate,
            },
            ...(user?.role === 'ADMIN' ? {} : { companyId: user?.companyId ?? undefined }),
        };

        const challenges = await this.prisma.challenge.findMany({
            where,
            select: { createdAt: true },
        });

        const months = [
            'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
            'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
        ];

        const monthly = months.map((name, i) => ({
            month: i + 1,
            monthName: name,
            totalChallenges: challenges.filter(
                (c) => new Date(c.createdAt).getMonth() === i,
            ).length,
        }));

        const totalChallenges = monthly.reduce((acc, m) => acc + m.totalChallenges, 0);

        return { year: currentYear, totalChallenges, monthly };
    }


    /**
     * Retorna desafios concluídos (status EXPIRED/INACTIVE).
     */
    async getCompletedActivities(page: number, limit: number, user) {
        const skip = (page - 1) * limit;
        const where = {
            status: { in: [ChallengeStatus.EXPIRED, ChallengeStatus.INACTIVE] },
            ...(user.role === 'ADMIN' ? {} : { companyId: user.companyId ?? undefined }),
        };

        const [data, total] = await Promise.all([
            this.prisma.challenge.findMany({
                skip,
                take: limit,
                where,
                select: { id: true, name: true, status: true, createdAt: true, updatedAt: true },
            }),
            this.prisma.challenge.count({ where }),
        ]);

        return { total, page, limit, data };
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

        return { total, page, limit, data };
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

        return { total, page, limit, data };
    }

    /**
     * Retorna quantidade de desafios por etapa do funil.
     */
    async getChallengesByFunnel(page: number, limit: number, user) {
        const skip = (page - 1) * limit;
        const where =
            user.role === 'ADMIN'
                ? {}
                : { companyId: user.companyId ?? undefined };

        const allStages = await this.prisma.challenge.groupBy({
            by: ['funnelStage'],
            where,
            _count: { id: true },
        });

        const paginated = allStages.slice(skip, skip + limit);
        const data = paginated.map((s) => ({ stage: s.funnelStage, total: s._count.id }));

        return { total: allStages.length, page, limit, data };
    }

    /**
     * Retorna quantidade de POCs realizadas.
     */
    async getPOCsCount(page: number, limit: number, user) {
        const where: any = { status: ConnectionStatus.POC_INVITATION };

        if (user && user.role !== 'ADMIN') {
            if (user.companyId) {
                where.companyId = user.companyId;
            }
        }

        const total = await this.prisma.challengeStartupConnection.count({ where });

        return { total, page, limit };
    }

    /**
     * Retorna quantidade de ideias submetidas.
     */
    async getIdeasCount(page: number, limit: number, user) {
        let where: any = {};

        if (user?.role !== 'ADMIN' && user?.companyId) {
            where.companyId = user.companyId;
        }

        const total = await this.prisma.idea.count({ where });

        return { total, page, limit };
    }

    /**
     * Retorna quantidade de desafios ativos.
     */

    async getActiveChallengesCount(page: number, limit: number, user) {
        const where: any = { status: ConnectionStatus.POC_INVITATION };

        if (user?.role !== 'ADMIN' && user?.companyId) {
            where.companyId = user.companyId;
        }

        const total = await this.prisma.challengeStartupConnection.count({ where });

        return { total, page, limit };
    }



    /**
     * Retorna quantidade total de usuários.
     */
    async getTotalUsersCount(page: number, limit: number, user) {
        const where =
            user.role === 'ADMIN'
                ? {}
                : { companyId: user.companyId ?? undefined };

        const total = await this.prisma.user.count({ where });
        const data = [{ name: 'Total de Usuários', total }];

        return { total, page, limit, data };
    }
}
