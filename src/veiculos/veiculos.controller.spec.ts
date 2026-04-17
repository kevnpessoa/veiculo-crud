import { Test } from '@nestjs/testing';
import { VeiculosController } from './veiculos.controller';
import { VeiculosService } from './veiculos.service';

const mockVeiculo = {
  id: 'test-uuid',
  placa: 'ABC-1234',
  chassi: '9BWZZZ377VT004251',
  renavam: '00123456789',
  modelo: 'Gol',
  marca: 'Volkswagen',
  ano: 2023,
};

const mockService = {
  findAll: jest.fn().mockReturnValue([mockVeiculo]),
  findOne: jest.fn().mockReturnValue(mockVeiculo),
  create: jest.fn().mockReturnValue(mockVeiculo),
  update: jest.fn().mockReturnValue({ ...mockVeiculo, modelo: 'Polo' }),
  remove: jest.fn(),
};

describe('VeiculosController', () => {
  let controller: VeiculosController;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [VeiculosController],
      providers: [{ provide: VeiculosService, useValue: mockService }],
    }).compile();
    controller = module.get(VeiculosController);
  });

  it('findAll deve retornar lista de veículos', () => {
    expect(controller.findAll()).toEqual([mockVeiculo]);
  });

  it('findOne deve retornar veículo pelo id', () => {
    expect(controller.findOne('test-uuid')).toEqual(mockVeiculo);
    expect(mockService.findOne).toHaveBeenCalledWith('test-uuid');
  });

  it('create deve criar veículo', () => {
    const { id, ...dto } = mockVeiculo;
    expect(controller.create(dto)).toEqual(mockVeiculo);
    expect(mockService.create).toHaveBeenCalledWith(dto);
  });

  it('update deve atualizar veículo', () => {
    const result = controller.update('test-uuid', { modelo: 'Polo' });
    expect(result.modelo).toBe('Polo');
  });

  it('remove deve remover veículo', () => {
    controller.remove('test-uuid');
    expect(mockService.remove).toHaveBeenCalledWith('test-uuid');
  });
});
