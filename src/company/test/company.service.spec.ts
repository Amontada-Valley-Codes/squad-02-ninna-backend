import { Test, TestingModule } from '@nestjs/testing';
import { EmpresaService } from '../company.service';
import { PrismaService } from '../../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { ConflictException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { CreateCompanyAndManagerDto } from '../dto/create-company_and_manager.dto';

describe('EmpresaService', () => {
  let service: EmpresaService;
  let prisma: PrismaService;

  const mockManagerDto: CreateCompanyAndManagerDto = {
    name: 'Nova Empresa',
    cnpj: '12345678901',
    description: 'Descrição',
    managerName: 'Manager Teste',
    managerEmail: 'manager@test.com',
    managerPassword: 'senha123',
  };

  const mockAdmin = { id: 'adminId', role: 'ADMIN' };

  beforeEach(async () => {
    // Prisma mock com any para ignorar erros de TS
    prisma = {
      company: {
        findUnique: jest.fn(),
        findMany: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
      user: {
        findUnique: jest.fn(),
      },
    } as unknown as PrismaService;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmpresaService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<EmpresaService>(EmpresaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a company if CNPJ is not found', async () => {
      (prisma.company.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.company.create as jest.Mock).mockResolvedValue({ id: '1', ...mockManagerDto });

      const result = await service.create(mockManagerDto);
      expect(result).toEqual({ id: '1', ...mockManagerDto });
    });

    it('should throw ConflictException if CNPJ exists', async () => {
      (prisma.company.findUnique as jest.Mock).mockResolvedValue({ id: '1' });
      await expect(service.create(mockManagerDto)).rejects.toThrow(ConflictException);
    });
  });

  describe('findAll', () => {
    it('should return all companies', async () => {
      (prisma.company.findMany as jest.Mock).mockResolvedValue(['empresa1', 'empresa2']);
      const result = await service.findAll();
      expect(result).toEqual(['empresa1', 'empresa2']);
    });
  });

  describe('findOne', () => {
    it('should return a company by id', async () => {
      (prisma.company.findUnique as jest.Mock).mockResolvedValue({ id: '1', name: 'Empresa' });
      const result = await service.findOne('1');
      expect(result).toEqual({ id: '1', name: 'Empresa' });
    });

    it('should throw NotFoundException if not found', async () => {
      (prisma.company.findUnique as jest.Mock).mockResolvedValue(null);
      await expect(service.findOne('1')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update a company', async () => {
      (prisma.company.findUnique as jest.Mock).mockResolvedValue({ id: '1' });
      (prisma.company.update as jest.Mock).mockResolvedValue({ id: '1', name: 'Atualizada' });

      const result = await service.update('1', { name: 'Atualizada' });
      expect(result).toEqual({ id: '1', name: 'Atualizada' });
    });
  });

  describe('remove', () => {
    it('should remove a company', async () => {
      (prisma.company.findUnique as jest.Mock).mockResolvedValue({ id: '1' });
      (prisma.company.delete as jest.Mock).mockResolvedValue({ id: '1' });

      const result = await service.remove('1');
      expect(result).toEqual({ id: '1' });
    });
  });

  describe('createCompanyWithManager', () => {
    beforeEach(() => {
      jest.spyOn(bcrypt, 'hash').mockImplementation(async () => 'hashedPassword');
    });

    it('should create a company with manager if admin', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockAdmin);
      (prisma.company.create as jest.Mock).mockResolvedValue({ id: '1', users: [{ name: 'Manager Teste' }] });

      const result = await service.createCompanyWithManager('adminId', mockManagerDto);
      expect(result).toEqual({ id: '1', users: [{ name: 'Manager Teste' }] });
      expect(prisma.company.create).toHaveBeenCalled();
    });

    it('should throw ForbiddenException if not admin', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue({ id: 'userId', role: 'USER' });
      await expect(service.createCompanyWithManager('userId', mockManagerDto)).rejects.toThrow(ForbiddenException);
    });

    it('should throw ConflictException if unique constraint fails', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockAdmin);
      (prisma.company.create as jest.Mock).mockRejectedValue({ code: 'P2002', meta: { target: 'cnpj' } });

      await expect(service.createCompanyWithManager('adminId', mockManagerDto)).rejects.toThrow(ConflictException);
    });
  });
});
