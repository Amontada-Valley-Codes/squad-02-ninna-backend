import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from '../auth.controller';
import { AuthService } from '../auth.service';
import { LoginDto } from '../dto/login.dto';
import { RegisterDto } from '../dto/resgister.dto';
import { InviteDto } from '../dto/inivite.dto';
import { RegisterInviteDto } from '../dto/invite-register.dto';
import { UserRole } from '@prisma/client';


// ✅ mock do AuthGuard
class MockAuthGuard {
  canActivate() {
    return true;
  }
}

// ✅ mock do decorator @User()
jest.mock('../guard/auth.decorator', () => ({
  Auth: () => () => {}, // ignora o decorator @Auth
  User: () => () => 'mocked-user', // retorna valor simulado
}));

describe('AuthController', () => {
  let controller: AuthController;
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            login: jest.fn(),
            register: jest.fn(),
            createInvite: jest.fn(),
            registerViaInvite: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    service = module.get<AuthService>(AuthService);
  });

  it('deve estar definido', () => {
    expect(controller).toBeDefined();
    expect(service).toBeDefined();
  });

  // ===== TESTE LOGIN =====
  describe('login', () => {
    it('deve retornar um token de acesso ao fazer login', async () => {
      const dto: LoginDto = {
        email: 'usuario@test.com',
        password: '123456',
      };

      const expectedResult = {
        access_token: 'jwt-token-mockado',
      };

      jest.spyOn(service, 'login').mockResolvedValue(expectedResult);

      const result = await controller.login(dto);

      expect(result).toEqual(expectedResult);
      expect(service.login).toHaveBeenCalledWith(dto);
    });
  });

  // ===== TESTE REGISTER =====
  describe('register', () => {
    it('deve registrar um usuário com sucesso', async () => {
      const dto: RegisterDto = {
        name: 'Bruno',
        email: 'bruno@test.com',
        password: '123456',
        role: UserRole.COMMON,
        companyId: '123',
      };

      const expectedResult = {
        id: '1',
        email: dto.email,
        name: dto.name,
        companyId: dto.companyId,
        role: dto.role,
      };

      jest.spyOn(service, 'register').mockResolvedValue(expectedResult);

      const result = await controller.register(dto);

      expect(result).toEqual(expectedResult);
      expect(service.register).toHaveBeenCalledWith(dto);
    });
  });

  // ===== TESTE INVITE =====
  describe('invite', () => {
    it('deve criar um convite com sucesso', async () => {
      const dto: InviteDto = {
        email: 'novo@teste.com',
        role: UserRole.COMMON,
      };

      const companyId = 'empresa-123';
      const expectedResult = { message: 'INVITE-ABC123' };

      jest.spyOn(service, 'createInvite').mockResolvedValue(expectedResult);

      const result = await controller.invite(dto, companyId);

      expect(result).toEqual(expectedResult);
      expect(service.createInvite).toHaveBeenCalledWith(dto, companyId);
    });
  });

  // ===== TESTE REGISTER VIA INVITE =====
  describe('registerInvite', () => {
    it('deve registrar um usuário a partir de um convite válido', async () => {
      const dto: RegisterInviteDto = {
        name: 'Carlos',
        password: 'senha123',
        token: 'invite-token-xyz',
      };

      const expectedResult = {
        message: 'Usuário registrado com sucesso',
        userId: '2',
      };

      jest.spyOn(service, 'registerViaInvite').mockResolvedValue(expectedResult);

      const result = await controller.registerInvite(dto);

      expect(result).toEqual(expectedResult);
      expect(service.registerViaInvite).toHaveBeenCalledWith(dto);
    });
  });
});
