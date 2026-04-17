import { NotFoundException } from '@nestjs/common';
import { VeiculosService } from './veiculos.service';
import * as fs from 'fs';

jest.mock('fs');
jest.mock('uuid', () => ({ v4: () => 'test-uuid' }));

const mockVeiculo = {
  id: 'test-uuid',
  placa: 'ABC-1234',
  chassi: '9BWZZZ377VT004251',
  renavam: '00123456789',
  modelo: 'Gol',
  marca: 'Volkswagen',
  ano: 2023,
};

describe('VeiculosService', () => {
  let service: VeiculosService;

  beforeEach(() => {
    service = new VeiculosService();
    (fs.readFileSync as jest.Mock).mockReturnValue(JSON.stringify([]));
    (fs.writeFileSync as jest.Mock).mockImplementation(() => {});
  });

  describe('findAll', () => {
    it('deve retornar lista vazia', () => {
      expect(service.findAll()).toEqual([]);
    });

    it('deve retornar veículos existentes', () => {
      (fs.readFileSync as jest.Mock).mockReturnValue(JSON.stringify([mockVeiculo]));
      expect(service.findAll()).toEqual([mockVeiculo]);
    });
  });

  describe('findOne', () => {
    it('deve retornar veículo pelo id', () => {
      (fs.readFileSync as jest.Mock).mockReturnValue(JSON.stringify([mockVeiculo]));
      expect(service.findOne('test-uuid')).toEqual(mockVeiculo);
    });

    it('deve lançar NotFoundException para id inexistente', () => {
      expect(() => service.findOne('inexistente')).toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('deve criar e retornar novo veículo com id gerado', () => {
      const { id, ...dto } = mockVeiculo;
      const result = service.create(dto);
      expect(result).toEqual(mockVeiculo);
      expect(fs.writeFileSync).toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('deve atualizar veículo existente', () => {
      (fs.readFileSync as jest.Mock).mockReturnValue(JSON.stringify([mockVeiculo]));
      const result = service.update('test-uuid', { modelo: 'Polo' });
      expect(result.modelo).toBe('Polo');
      expect(fs.writeFileSync).toHaveBeenCalled();
    });

    it('deve lançar NotFoundException para id inexistente', () => {
      expect(() => service.update('inexistente', { modelo: 'Polo' })).toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('deve remover veículo existente', () => {
      (fs.readFileSync as jest.Mock).mockReturnValue(JSON.stringify([mockVeiculo]));
      service.remove('test-uuid');
      expect(fs.writeFileSync).toHaveBeenCalled();
    });

    it('deve lançar NotFoundException para id inexistente', () => {
      expect(() => service.remove('inexistente')).toThrow(NotFoundException);
    });
  });
});
