import { Injectable } from '@nestjs/common';
import { FunnelStage } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class DashboardService {
    constructor(private readonly prisma: PrismaService) { }

    /**
     * Retorna todos os usuários paginados.
     * @param page Página atual
     * @param limit Limite de registros por página
     * @returns Lista paginada de usuários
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

        // Remove campos sensíveis de cada usuário
        const sanitizedUsers = users.map(({ password, ...user }) => ({
            ...user,
            email: user.email, // mantenha apenas se for seguro exibir
        }));

        return {
            total,
            page,
            limit,
            data: sanitizedUsers,
        };
    }


    /**
     * Retorna a quantidade de usuários por empresa.
     * @param page Página atual
     * @param limit Limite de registros por página
     * @returns Lista de empresas com seus usuários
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

        const sanitizedCompanies = companies.map((company) => ({
            companyId: company.id,
            companyName: company.name,
            totalUsers: company.users.length,
            users: company.users.map(({ password, email, phone, pictures, ...user }) => user),
        }));

        return {
            total,
            page,
            limit,
            data: sanitizedCompanies,
        };
    }


    /**
     * Retorna estatísticas de empresas (usuários e desafios).
     * @param page Página atual
     * @param limit Limite de registros por página
     * @returns Lista de empresas com métricas de desafios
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

        const formattedData = companies.map(company => {
            const totalUsers = company.users.length;
            const activeChallenges = company.challenges.filter(
                ch => ch.funnelStage !== FunnelStage.EXPERIMENTATION
            ).length;
            const completedChallenges = company.challenges.filter(
                ch => ch.funnelStage === FunnelStage.EXPERIMENTATION
            ).length;

            return {
                name: company.name,
                totalUsers,
                activeChallenges,
                completedChallenges,
            };
        });

        const total = await this.prisma.company.count();
        return { total, page, limit, data: formattedData };
    }

    /**
     * Retorna todos os desafios paginados.
     * @param page Página atual
     * @param limit Limite de registros por página
     * @returns Lista de desafios
     */
    async getAllChallenges(page: number, limit: number) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.prisma.challenge.findMany({ skip, take: limit }),
            this.prisma.challenge.count(),
        ]);
        return { total, page, limit, data };
    }

    /**
     * Retorna apenas os desafios públicos.
     * @param page Página atual
     * @param limit Limite de registros por página
     * @returns Lista de desafios públicos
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
        return { total, page, limit, data };
    }

    /**
     * Retorna apenas os desafios internos.
     * @param page Página atual
     * @param limit Limite de registros por página
     * @returns Lista de desafios internos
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
        return { total, page, limit, data };
    }

    /**
     * Retorna o total de desafios criados por mês em um ano.
     * @param year Ano desejado (padrão: ano atual)
     * @returns Estatísticas mensais de criação de desafios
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

        const monthNames = [
            'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
            'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
        ];

        const data = monthNames.map((name, i) => ({
            month: i + 1,
            monthName: name,
            totalChallenges: challenges.filter(
                (c) => new Date(c.createdAt).getMonth() === i,
            ).length,
        }));

        const total = data.reduce((acc, item) => acc + item.totalChallenges, 0);
        return { year: currentYear, totalChallenges: total, monthly: data };
    }

}
