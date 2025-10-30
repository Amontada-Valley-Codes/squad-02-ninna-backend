import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateConnectionDto } from './dto/create-connection.dto';
import { ConnectionStatus } from '@prisma/client';

@Injectable()
export class ConnectionsService {
  constructor(private prisma: PrismaService) { }

  // Startup solicita um match
  async requestConnection(challengeId: string, startupId: string) {
    const existing = await this.prisma.challengeStartupConnection.findFirst({
      where: { challengeId, startupId },
    });

    if (existing)
      throw new BadRequestException('Já existe uma solicitação para este desafio.');

    const challenge = await this.prisma.challenge.findUnique({
      where: { id: challengeId },
      include: { company: { select: { id: true } } },
    });

    if (!challenge) throw new NotFoundException('Desafio não encontrado.');
    if (challenge.visibility !== 'PUBLIC')
      throw new ForbiddenException('Este desafio não é público.');

    return this.prisma.challengeStartupConnection.create({
      data: {
        challengeId,
        startupId,
        companyId: challenge.company.id,
        status: ConnectionStatus.INTEREST,
      },
    });
  }


  // Empresa aceita a solicitação
  async acceptConnection(id: string) {
    const connection = await this.prisma.challengeStartupConnection.findUnique({ where: { id } });
    if (!connection) throw new NotFoundException('Conexão não encontrada.');

    return this.prisma.challengeStartupConnection.update({
      where: { id },
      data: { status: ConnectionStatus.MATCH },
    });
  }

  // Empresa recusa (pode atualizar status ou deletar)
  async rejectConnection(id: string) {
    const connection = await this.prisma.challengeStartupConnection.findUnique({ where: { id } });
    if (!connection) throw new NotFoundException('Conexão não encontrada.');

    return this.prisma.challengeStartupConnection.delete({ where: { id } });
  }

  // Listar solicitações pendentes para empresa
  async getPendingConnections(companyId: string) {
    return this.prisma.challengeStartupConnection.findMany({
      where: { companyId, status: ConnectionStatus.INTEREST },
      include: { startup: true, challenge: true },
    });
  }

  // Listar conexões aprovadas (match)
  async getApprovedConnections(companyId: string) {
    return this.prisma.challengeStartupConnection.findMany({
      where: { companyId, status: ConnectionStatus.MATCH },
      include: { startup: true, challenge: true },
    });
  }
}
