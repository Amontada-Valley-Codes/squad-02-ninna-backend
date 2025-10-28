import { Injectable } from '@nestjs/common';
import { FunnelStage, ChallengeStatus } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class DashboardService {
    constructor(private readonly prisma: PrismaService) { }

    /**
     * Retorna todos os usuários paginados.
     */
    async getAllUsers(page: number, limit: number) {
        const skip = (page - 1) * limit;

        const [users, total] = await Promise.all([
            this.prisma.user.findMany({
                skip,
                take: limit,
                include: { company: true },
            }),
            this.prisma.user.count(),
        ]);

        const sanitized = users.map(({ password, ...user }) => user);
        return { total, page: page, limit: limit, data: sanitized };
    }

    /**
     * Retorna a quantidade de usuários por empresa.
     */
    async getUsersPerCompany(page: number, limit: number) {
        const skip = (page - 1) * limit;

        const [companies, total] = await Promise.all([
            this.prisma.company.findMany({
                skip,
                take: limit,
                include: { users: true },
            }),
            this.prisma.company.count(),
        ]);

        const data = companies.map((company) => ({
            companyId: company.id,
            companyName: company.name,
            totalUsers: company.users.length,
            users: company.users.map(({ password, ...u }) => u),
        }));

        return { total, page: page, limit: limit, data };
    }

    /**
     * Retorna estatísticas de empresas (usuários e desafios).
     */
    async getCompanies(page: number, limit: number) {
        const skip = (page - 1) * limit;

        const companies = await this.prisma.company.findMany({
            skip,
            take: limit,
            select: {
                name: true,
                users: { select: { id: true } },
                challenges: { select: { id: true, funnelStage: true } },
            },
        });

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

        const total = await this.prisma.company.count();
        return { total, page: page, limit: limit, data };
    }

    /**
     * Retorna todos os desafios (paginado).
     */
    async getAllChallenges(page: number, limit: number) {
        const skip = (page - 1) * limit;

        const [data, total] = await Promise.all([
            this.prisma.challenge.findMany({ skip, take: limit }),
            this.prisma.challenge.count(),
        ]);
        return { total, page: page, limit: limit, data };
    }

    /**
     * Retorna apenas desafios públicos (paginado).
     */
    async getPublicChallenges(page: number, limit: number) {
        const skip = (page - 1) * limit;

        const [data, total] = await Promise.all([
            this.prisma.challenge.findMany({
                where: { visibility: 'PUBLIC' },
                skip,
                take: limit,
            }),
            this.prisma.challenge.count({ where: { visibility: 'PUBLIC' } }),
        ]);
        return { total, page: page, limit: limit, data };
    }

    /**
     * Retorna apenas desafios internos (paginado).
     */
    async getPrivateChallenges(page: number, limit: number) {
        const skip = (page - 1) * limit;

        const [data, total] = await Promise.all([
            this.prisma.challenge.findMany({
                where: { visibility: 'INTERNAL' },
                skip,
                take: limit,
            }),
            this.prisma.challenge.count({ where: { visibility: 'INTERNAL' } }),
        ]);
        return { total, page: page, limit: limit, data };
    }

    /**
     * Retorna total de desafios criados por mês em um ano.
     */
    async getChallengesTimeline(year?: number) {
        const currentYear = year || new Date().getFullYear();
        const challenges = await this.prisma.challenge.findMany({
            where: {
                createdAt: {
                    gte: new Date(`${currentYear}-01-01`),
                    lt: new Date(`${currentYear + 1}-01-01`),
                },
            },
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
    async getCompletedActivities(page: number, limit: number) {
        const skip = (page - 1) * limit;

        const [data, total] = await Promise.all([
            this.prisma.challenge.findMany({
                skip,
                take: limit,
                where: { status: { in: [ChallengeStatus.EXPIRED, ChallengeStatus.INACTIVE] } },
                select: { id: true, name: true, status: true, createdAt: true, updatedAt: true },
            }),
            this.prisma.challenge.count({
                where: { status: { in: [ChallengeStatus.EXPIRED, ChallengeStatus.INACTIVE] } },
            }),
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
                where: { status: 'MATCH' },
                select: { id: true, challengeId: true, startupId: true, createdAt: true },
            }),
            this.prisma.challengeStartupConnection.count({ where: { status: 'MATCH' } }),
        ]);

        return { total, page: page, limit: limit, data };
    }

    /**
     * Retorna quantidade de desafios por etapa do funil.
     */
    async getChallengesByFunnel(page: number, limit: number) {
        const skip = (page - 1) * limit;

        const allStages = await this.prisma.challenge.groupBy({
            by: ['funnelStage'],
            _count: { id: true },
        });

        const paginated = allStages.slice(skip, skip + limit);
        const data = paginated.map((s) => ({ stage: s.funnelStage, total: s._count.id }));

        return { total: allStages.length, page: page, limit: limit, data };
    }

    /**
     * Retorna quantidade de POCs realizadas.
     */
    async getPOCsCount(page: number, limit: number) {
        const total = await this.prisma.challengeStartupConnection.count({
            where: { status: 'POC_INVITATION' },
        });

        const data = [{ name: 'POCs Realizadas', total }];
        return { total, page: page, limit: limit, data };
    }

    /**
     * Retorna quantidade de ideias submetidas.
     */
    async getIdeasCount(page: number, limit: number) {
        const total = await this.prisma.idea.count();

        const data = [{ name: 'Ideias Submetidas', total }];
        return { total, page: page, limit: limit, data };
    }

    /**
     * Retorna quantidade de desafios ativos.
     */
    async getActiveChallengesCount(page: number, limit: number) {
        const total = await this.prisma.challenge.count({ where: { status: 'ACTIVE' } });

        const data = [{ name: 'Desafios Ativos', total }];
        return { total, page: page, limit: limit, data };
    }

    /**
     * Retorna quantidade total de usuários.
     */
    async getTotalUsersCount(page: number, limit: number) {
        const total = await this.prisma.user.count();

        const data = [{ name: 'Total de Usuários', total }];
        return { total, page: page, limit: limit, data };
    }
}
