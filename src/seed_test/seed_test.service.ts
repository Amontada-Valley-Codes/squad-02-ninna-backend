import { Injectable } from '@nestjs/common';
import { PrismaClient, UserRole, Visibility, FunnelStage, Challenge, Idea, User } from '@prisma/client';

@Injectable()
export class TestService {
    private prisma = new PrismaClient();

    async seedDatabase() {
        console.log('🌱 Iniciando seed de dados...');

        // 1️⃣ Limpar dados existentes
        await this.prisma.ideaLike.deleteMany({});
        await this.prisma.ideaComment.deleteMany({});
        await this.prisma.idea.deleteMany({});
        await this.prisma.challenge.deleteMany({});
        await this.prisma.user.deleteMany({});
        await this.prisma.company.deleteMany({});

        // 2️⃣ Criar empresa
        const company = await this.prisma.company.create({
            data: {
                name: 'TechCorp Inovação',
                cnpj: '12345678000199',
                description: 'Empresa fictícia para testes de desafios e ideias',
            },
        });
        // 3️⃣ Criar usuários
        const users: User[] = [];

        const roles = [UserRole.MANAGER, UserRole.COMMON, UserRole.EVALUATOR, UserRole.ADMIN];
        const firstNames = ['Alice', 'Bruno', 'Carla', 'Daniel', 'Eduardo', 'Fernanda', 'Gabriel', 'Helena', 'Igor', 'Juliana'];
        const lastNames = ['Silva', 'Souza', 'Lima', 'Oliveira', 'Costa', 'Pereira', 'Martins', 'Ribeiro', 'Almeida', 'Gomes'];

        for (let i = 0; i < 20; i++) {
            const firstName = firstNames[i % firstNames.length];
            const lastName = lastNames[i % lastNames.length];
            const role = roles[i % roles.length];
            const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@techcorp.com`;

            const user = await this.prisma.user.create({
                data: {
                    name: `${firstName} ${lastName}`,
                    email,
                    password: `hashed_password${i + 1}`,
                    role,
                    companyId: company.id,
                },
            });

            users.push(user);
        }

        console.log(`✅ Criados ${users.length} usuários!`);

        // 4️⃣ Criar 15 desafios
        const challenges: Challenge[] = [];
        for (let i = 1; i <= 15; i++) {
            const challenge = await this.prisma.challenge.create({
                data: {
                    name: `Desafio ${i}`,
                    theme: `Tema ${i}`,
                    description: `Descrição detalhada do desafio ${i}`,
                    startDate: new Date(),
                    endDate: new Date(new Date().setMonth(new Date().getMonth() + ((i % 3) + 1))),
                    visibility: i % 2 === 0 ? Visibility.PUBLIC : Visibility.INTERNAL,
                    funnelStage: Object.values(FunnelStage)[i % Object.values(FunnelStage).length],
                    companyId: company.id,
                    userId: users[i % users.length].id,
                },
            });
            challenges.push(challenge);
        }

        // 5️⃣ Criar 50 ideias
        const ideas: Idea[] = [];
        for (let i = 1; i <= 50; i++) {
            const idea = await this.prisma.idea.create({
                data: {
                    title: `Ideia ${i}`,
                    description: `Descrição detalhada da ideia ${i}`,
                    challengeId: challenges[i % challenges.length].id,
                    userId: users[i % users.length].id,
                    companyId: company.id,
                },
            });
            ideas.push(idea);
        }

        // 6️⃣ Criar ~70 comentários
        const commentsData: { ideaId: string; userId: string; text: string }[] = [];
        for (let i = 0; i < 70; i++) {
            commentsData.push({
                ideaId: ideas[i % ideas.length].id,
                userId: users[i % users.length].id,
                text: `Comentário ${i + 1} sobre a ideia`,
            });
        }
        await this.prisma.ideaComment.createMany({ data: commentsData });

        // 7️⃣ Criar ~70 curtidas
        const likesData: { ideaId: string; userId: string }[] = [];
        for (let i = 0; i < 70; i++) {
            likesData.push({
                ideaId: ideas[i % ideas.length].id,
                userId: users[i % users.length].id,
            });
        }
        await this.prisma.ideaLike.createMany({ data: likesData });

        console.log('✅ Seed robusta concluída!');
        return { message: 'Seed executada com sucesso' };
    }
}
