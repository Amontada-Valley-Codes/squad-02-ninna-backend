import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { CreateStartupDto } from './dto/create-startup.dto';
import { UpdateStartupDto } from './dto/update-startup.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as fs from 'fs';
import * as path from 'path';



@Injectable()
export class StartupService {
  private readonly logger = new Logger(StartupService.name);
  constructor(
    private prisma: PrismaService
  ) { }



  async create(createStartup: CreateStartupDto) {
    const startupFound = await this.prisma.startup.findUnique({
      where: { cnpj: createStartup.cnpj }
    })
    if (startupFound != null) throw new ConflictException("CNPJ ja vinculado a uma Startups!")

    const newStartup = await this.prisma.startup.create({
      data: { ...createStartup }
    })

    return newStartup;
  }

  async findAll() {
    const allStartups = await this.prisma.startup.findMany()

    return allStartups;
  }

  async segmentFilter(segment: string) {
    const segmentFound = await this.prisma.startup.findMany({
      where: { segment: { equals: segment, mode: 'insensitive' } }
    })

    return segmentFound;
  }

  // async technologyFilter(technologies: string[]) { //tenho que testar *************************************************************
  //   const startups = await this.prisma.startup.findMany({
  //     where: {
  //       technologies: {
  //         hasSome: technologies, // <-- procura startups que contenham ao menos uma dessas tecnologias

  //       },
  //     },
  //   });

  //   return startups
  // }

  // async filterProblemItSolves(solved: string[]) { // testar *************************************************************************
  //   const startups = await this.prisma.startup.findMany({
  //     where: {
  //       problem: {
  //         hasSome: solved,
  //       }
  //     }
  //   })

  //   return startups
  // }


  async technologyFilter(tech: string[]) {
    return this.prisma.startup.findMany({
      where: { technologies: { hasSome: tech } },
    });
  }

  async filterProblemItSolves(problem: string[]) {
    return this.prisma.startup.findMany({
      where: { problem: { hasSome: problem } },
    });
  }

  async update(id: string, updateStartup: UpdateStartupDto) {
    const startupFound = await this.prisma.startup.findUnique({
      where: { id }
    })
    if (!startupFound) throw new NotFoundException("ID não localizado!")

    const updade = await this.prisma.startup.update({
      where: { id },
      data: { ...updateStartup }
    })

    return updade;
  }

  async remove(id: string) {
    const startupFound = await this.prisma.startup.findUnique({
      where: { id }
    })
    if (!startupFound) throw new NotFoundException("ID não localizado!")

    const deleteStartup = await this.prisma.startup.delete({
      where: { id },
    })

    return deleteStartup;
  }


  async seedStartups() {
    const filePath = path.join(process.cwd(), 'src', 'startup', 'seeds', 'startups.json');
    const data = fs.readFileSync(filePath, 'utf-8');
    const startups = JSON.parse(data);

    for (const startup of startups) {
      // Upsert evita duplicados (usa CNPJ como chave única)
      await this.prisma.startup.upsert({
        where: { cnpj: startup.cnpj },
        update: { ...startup },
        create: {
          ...startup
        },
      });
    }

    this.logger.log(`${startups.length} startups criadas com sucesso! ✅`);
  }
  async onModuleInit() {
    await this.seedStartups();
  }

}
