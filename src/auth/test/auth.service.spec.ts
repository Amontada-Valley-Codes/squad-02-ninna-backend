// src/auth/test/auth.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../auth.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';
import { BadRequestException, ConflictException, UnauthorizedException } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { mailService } from '../../mail/mail.service';


describe('AuthService', () => {
  let service: AuthService;
  let jwtMock: { sign: jest.Mock };
  let prismaMock: any;
  let mailMock: any;

  beforeEach(async () => {
    // mocks
    jwtMock = { sign: jest.fn().mockReturnValue('signed-token') };

    prismaMock = {
      user: {
        findUnique: jest.fn(),
        create: jest.fn(),
        upsert: jest.fn(),
      },
      invite: {
        create: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
      },
    };

    mailMock = {
      sendInviteEmail: jest.fn().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: JwtService, useValue: jwtMock },
        { provide: PrismaService, useValue: prismaMock as unknown as PrismaService },
        { provide: mailService, useValue: mailMock as unknown as mailService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  afterEach(() => {
    jest.resetAllMocks();
    delete process.env.ADMIN_PASSWORD;
    delete process.env.ADMIN_NAME;
    delete process.env.ADMIN_EMAIL;
  });

  // -------- validateUser ----------
  describe('validateUser', () => {
    it('deve validar usuário com sucesso', async () => {
      const plain = 'senha123';
      const hashed = await bcrypt.hash(plain, 10);
      const userFromDb = { id: 'u1', email: 'u@test.com', password: hashed, role: UserRole.COMMON, companyId: 'c1' };

      prismaMock.user.findUnique.mockResolvedValue(userFromDb);

      const result = await service.validateUser('u@test.com', plain);
      expect(result).toEqual(userFromDb);
      expect(prismaMock.user.findUnique).toHaveBeenCalledWith({ where: { email: 'u@test.com' } });
    });

    it('deve lançar UnauthorizedException quando email não existe', async () => {
      prismaMock.user.findUnique.mockResolvedValue(null);
      await expect(service.validateUser('no@one.com', 'x')).rejects.toBeInstanceOf(UnauthorizedException);
    });

    it('deve lançar UnauthorizedException quando usuário sem senha', async () => {
      prismaMock.user.findUnique.mockResolvedValue({ id: 'u1', email: 'u@test.com', password: null });
      await expect(service.validateUser('u@test.com', 'x')).rejects.toBeInstanceOf(UnauthorizedException);
    });

    it('deve lançar UnauthorizedException quando senha inválida', async () => {
      const hashed = await bcrypt.hash('outra', 10);
      prismaMock.user.findUnique.mockResolvedValue({ id: 'u1', email: 'u@test.com', password: hashed });
      await expect(service.validateUser('u@test.com', 'senha-errada')).rejects.toBeInstanceOf(UnauthorizedException);
    });
  });

  // -------- login ----------
  describe('login', () => {
    it('deve retornar access_token', async () => {
      const user = { id: 'u1', email: 'u@test.com', role: UserRole.COMMON, companyId: 'c1' };
      // mock internal validateUser para não depender do bcrypt aqui
      jest.spyOn(service as any, 'validateUser').mockResolvedValue(user);

      const result = await service.login({ email: user.email, password: 'irrelevante' });
      expect(result).toEqual({ access_token: 'signed-token' });
      expect(jwtMock.sign).toHaveBeenCalledWith({
        sub: user.id,
        email: user.email,
        role: user.role,
        companyId: user.companyId,
      });
    });
  });

  // -------- register ----------
  describe('register', () => {
    it('deve registrar usuário com sucesso', async () => {
      const dto = {
        name: 'Bruno',
        email: 'bruno@test.com',
        password: '123456',
        role: UserRole.COMMON,
        companyId: 'comp-1',
      };

      prismaMock.user.findUnique.mockResolvedValue(null);
      const created = { id: 'u-1', name: dto.name, email: dto.email, role: dto.role, companyId: dto.companyId };
      prismaMock.user.create.mockResolvedValue(created);

      const res = await service.register(dto as any);
      expect(res).toEqual(created);
      expect(prismaMock.user.findUnique).toHaveBeenCalledWith({ where: { email: dto.email } });
      expect(prismaMock.user.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ email: dto.email, name: dto.name }),
          select: expect.any(Object),
        }),
      );
    });

    it('deve lançar ConflictException quando email já existe', async () => {
      const dto = { name: 'Bruno', email: 'bruno@test.com', password: '123456', role: UserRole.COMMON, companyId: 'c' };
      prismaMock.user.findUnique.mockResolvedValue({ id: 'u-existing' });
      await expect(service.register(dto as any)).rejects.toBeInstanceOf(ConflictException);
    });
  });

  // -------- createInvite ----------
  describe('createInvite', () => {
    it('deve criar convite e enviar email', async () => {
      const dto = { email: 'novo@test.com', role: UserRole.COMMON };
      const companyId = 'comp-1';
      const inviteFromDb = { id: 'inv1', token: 'tok-123', email: dto.email, role: dto.role, companyId, expiresAt: new Date(), used: false };
      prismaMock.invite.create.mockResolvedValue(inviteFromDb);

      const res = await service.createInvite(dto as any, companyId);

expect(res).toEqual({ message: 'Convite enviado com sucesso' });
expect(prismaMock.invite.create).toHaveBeenCalled();
expect(mailMock.sendInviteEmail).toHaveBeenCalledWith(
  dto.email,
  expect.stringMatching(/registerInvite=/)
);

    });
  });


  // -------- registerViaInvite ----------
  describe('registerViaInvite', () => {
    it('deve registrar usuário via convite com sucesso', async () => {
      const dto = { token: 'tok-abc', name: 'Maria', password: 'senha123' };
      const invite = { id: 'inv1', token: dto.token, email: 'maria@test.com', role: UserRole.COMMON, companyId: 'comp-1', used: false, expiresAt: new Date(Date.now() + 1000 * 60 * 60) };
      prismaMock.invite.findUnique.mockResolvedValue(invite);

      const createdUser = { id: 'u-new', name: dto.name, email: invite.email, role: invite.role, companyId: invite.companyId };
      prismaMock.user.create.mockResolvedValue(createdUser);
      prismaMock.invite.update.mockResolvedValue({ ...invite, used: true });

      const res = await service.registerViaInvite(dto as any);
      expect(res).toEqual({ message: 'Usuário cadastrado com sucesso', userId: createdUser.id });
      expect(prismaMock.user.create).toHaveBeenCalled();
      expect(prismaMock.invite.update).toHaveBeenCalledWith({ where: { id: invite.id }, data: { used: true } });
    });

    it('deve falhar quando convite não existe', async () => {
      prismaMock.invite.findUnique.mockResolvedValue(null);
      await expect(service.registerViaInvite({ token: 'nope' } as any)).rejects.toBeInstanceOf(BadRequestException);
    });

    it('deve falhar quando convite já usado', async () => {
      const invite = { id: 'inv1', token: 'tok', used: true, expiresAt: new Date(Date.now() + 1000) };
      prismaMock.invite.findUnique.mockResolvedValue(invite);
      await expect(service.registerViaInvite({ token: 'tok' } as any)).rejects.toBeInstanceOf(BadRequestException);
    });

    it('deve falhar quando convite expirado', async () => {
      const invite = { id: 'inv1', token: 'tok', used: false, expiresAt: new Date(Date.now() - 1000) };
      prismaMock.invite.findUnique.mockResolvedValue(invite);
      await expect(service.registerViaInvite({ token: 'tok' } as any)).rejects.toBeInstanceOf(BadRequestException);
    });
  });

  // -------- onModuleInit / seedAdmin ----------
  describe('onModuleInit (seedAdmin)', () => {
    it('deve criar/atualizar admin quando variáveis existirem', async () => {
      process.env.ADMIN_PASSWORD = 'adminpass';
      process.env.ADMIN_NAME = 'Admin Name';
      process.env.ADMIN_EMAIL = 'admin@system.com';

      prismaMock.user.upsert.mockResolvedValue({ id: 'admin-1' });

      await service.onModuleInit();
      expect(prismaMock.user.upsert).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { email: process.env.ADMIN_EMAIL },
          create: expect.objectContaining({ role: UserRole.ADMIN }),
        }),
      );
    });

    it('deve lançar erro quando variáveis ausentes', async () => {
      // garante que variáveis não existam
      delete process.env.ADMIN_PASSWORD;
      delete process.env.ADMIN_NAME;
      delete process.env.ADMIN_EMAIL;

      await expect(service.onModuleInit()).rejects.toThrow();
    });
  });
});
