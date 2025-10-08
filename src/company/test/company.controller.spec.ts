import { EmpresaController } from '../company.controller';
import { EmpresaService } from '../company.service';
import { CreateCompanyAndManagerDto } from '../dto/create-company_and_manager.dto';
import { UpdateEmpresaDto } from '../dto/update-empresa.dto';

describe('EmpresaController Unit Tests', () => {
  let controller: EmpresaController;
  let service: EmpresaService;

  const mockUser = { id: 'userId', companyId: 'companyId', role: 'ADMIN' };

  const mockService = {
    findAll: jest.fn().mockResolvedValue(['mockCompany1', 'mockCompany2']),
    findOne: jest.fn().mockImplementation((id: string) => ({ id, name: 'mockCompany' })),
    update: jest.fn().mockImplementation((id: string, dto: UpdateEmpresaDto) => ({ id, ...dto })),
    remove: jest.fn().mockImplementation((id: string) => ({ id })),
    createCompanyWithManager: jest.fn().mockImplementation(
      (userId: string, dto: CreateCompanyAndManagerDto) => ({
        id: '1',
        ...dto,
        createdBy: userId,
      }),
    ),
  };

  beforeEach(() => {
    service = mockService as any;
    controller = new EmpresaController(service);
  });

  it('Controller deve estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('findAll: deve listar todas as empresas', async () => {
    const result = await controller.findAll();
    expect(result).toEqual(['mockCompany1', 'mockCompany2']);
    expect(mockService.findAll).toHaveBeenCalled();
  });

  it('findOne: deve retornar uma empresa pelo ID', async () => {
    const result = await controller.findOne('1', mockUser);
    expect(result).toEqual({ id: '1', name: 'mockCompany' });
    expect(mockService.findOne).toHaveBeenCalledWith('1');
  });

  it('update: deve atualizar uma empresa', async () => {
    const dto: UpdateEmpresaDto = { name: 'Empresa Atualizada' };
    const result = await controller.update('1', dto, mockUser);
    expect(result).toEqual({ id: '1', ...dto });
    expect(mockService.update).toHaveBeenCalledWith('1', dto);
  });

  it('remove: deve deletar uma empresa', async () => {
    const result = await controller.remove('1', mockUser);
    expect(result).toEqual({ id: '1' });
    expect(mockService.remove).toHaveBeenCalledWith('1');
  });

  it('createCompany: deve criar empresa com gerente inicial', async () => {
    const dto: CreateCompanyAndManagerDto = {
      name: 'Nova Empresa',
      cnpj: '12345678901',
      managerName: 'Gerente Teste',
      managerEmail: 'manager@test.com',
      managerPassword: 'senha123',
    };

    const result = await controller.createCompany(dto, mockUser.id);
    expect(result).toEqual({ id: '1', ...dto, createdBy: mockUser.id });
    expect(mockService.createCompanyWithManager).toHaveBeenCalledWith(mockUser.id, dto);
  });
});
