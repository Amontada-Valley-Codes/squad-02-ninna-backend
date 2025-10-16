import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateChecklistDto } from './dto/create-checklist.dto';
import { UpdateChecklistDto } from './dto/update-checklist.dto';

@Injectable()
export class ChecklistService {
  constructor(private prisma: PrismaService) { }

 async create(dto: CreateChecklistDto) {
    return this.prisma.checklist.create({
      data: {
        title: dto.title,
        items: dto.items?.length
          ? { create: dto.items.map(i => ({ title: i.title })) }
          : undefined,
      },
      include: { items: true },
    });
  }

  async findAll() {
    return this.prisma.checklist.findMany({ include: { items: true } });
  }

  async findOne(id: string) {
    const checklist = await this.prisma.checklist.findUnique({
      where: { id },
      include: { items: true },
    });
    if (!checklist) throw new NotFoundException('Checklist não encontrado!');
    return checklist;
  }

  async update(id: string, dto: UpdateChecklistDto) {
    const checklist = await this.findOne(id);
    return this.prisma.checklist.update({
      where: { id },
      data: {
        title: dto.title ?? checklist.title,
        items: dto.items
          ? {
              deleteMany: {},
              create: dto.items.map(i => ({ title: i.title })),
            }
          : undefined,
      },
      include: { items: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.checklist.delete({ where: { id } });
  }

  async addItems(checklistId: string, items: { title: string }[]) {
    await this.findOne(checklistId);
    return this.prisma.checklistItem.createMany({
      data: items.map(i => ({ title: i.title, checklistId })),
    });
  }

  async removeItem(itemId: string) {
    const item = await this.prisma.checklistItem.findUnique({ where: { id: itemId } });
    if (!item) throw new NotFoundException('Item não encontrado!');
    return this.prisma.checklistItem.delete({ where: { id: itemId } });
  }

  async toggleItemCompleted(itemId: string, completed: boolean) {
    const item = await this.prisma.checklistItem.findUnique({ where: { id: itemId } });
    if (!item) throw new NotFoundException('Item não encontrado!');
    return this.prisma.checklistItem.update({
      where: { id: itemId },
      data: { isCompleted: completed },
    });
  }


}
