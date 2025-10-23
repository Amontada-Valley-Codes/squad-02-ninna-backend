import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { FunnelStage } from '@prisma/client';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) { }

  // 🧍 Todos os usuários

  async getAllUsers(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.user.findMany({
        skip,
        take: limit,
        include: { company: true },
      }),
      this.prisma.user.count(),
    ]);

    return { total, page, limit, data };
  }


  // 🧑‍💼 Usuários por empresa

  async getUsersPerCompany(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const companies = await this.prisma.company.findMany({
      skip,
      take: limit,
      include: { users: true },
    });

    const result = companies.map((c) => ({
      companyName: c.name,
      totalUsers: c.users.length,
      users: c.users,
    }));

    const total = await this.prisma.company.count();
    return { total, page, limit, data: result };
  }

  async getCompanies(page: number, limit: number) {
    const skip = (page - 1) * limit;

    // Busca empresas com contagens agregadas
    const companies = await this.prisma.company.findMany({
      skip,
      take: limit,
      select: {
        name: true,
        users: { select: { id: true } }, // Para contar usuários
        challenges: { select: { id: true, funnelStage: true } }, // Para contar desafios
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
        name: company.name,               // Nome da empresa
        totalUsers,                       // Total de usuários
        activeChallenges,                 // Desafios ativos
        completedChallenges,              // Desafios concluídos / triados
      };
    });

    const total = await this.prisma.company.count();

    return {
      total,       // Total de empresas cadastradas
      page,        // Página atual
      limit,       // Limite por página
      data: formattedData,
    };
  }

  // 💡 Todos os desafios

  async getAllChallenges(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.challenge.findMany({
        skip,
        take: limit,
      }),
      this.prisma.challenge.count(),
    ]);

    return { total, page, limit, data };
  }

  // ==============================================================
  // 🔓 Desafios públicos
  // ==============================================================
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

  // ==============================================================
  // 🔒 Desafios privados
  // ==============================================================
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


  // 📆 Quantidade de desafios criados ao longo dos meses de um ano

  async getChallengesTimeline(year?: number) {
    const currentYear = year || new Date().getFullYear();

    // Busca todos os desafios criados no ano informado
    const challenges = await this.prisma.challenge.findMany({
      where: {
        createdAt: {
          gte: new Date(`${currentYear}-01-01`),
          lt: new Date(`${currentYear + 1}-01-01`),
        },
      },
      select: {
        createdAt: true,
      },
    });

    // Contador de desafios por mês (1 a 12)
    const months = Array.from({ length: 12 }, (_, i) => i + 1);
    const monthNames = [
      'Janeiro',
      'Fevereiro',
      'Março',
      'Abril',
      'Maio',
      'Junho',
      'Julho',
      'Agosto',
      'Setembro',
      'Outubro',
      'Novembro',
      'Dezembro',
    ];

    const data = months.map((month) => {
      const count = challenges.filter(
        (c) => new Date(c.createdAt).getMonth() + 1 === month,
      ).length;

      return {
        month,
        monthName: monthNames[month - 1],
        totalChallenges: count,
      };
    });

    const total = data.reduce((acc, item) => acc + item.totalChallenges, 0);

    return {
      year: currentYear,
      totalChallenges: total,
      monthly: data,
    };
  }
}

