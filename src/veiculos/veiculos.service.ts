import { Injectable, NotFoundException } from '@nestjs/common';
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { Veiculo } from './veiculo.entity';
import { CreateVeiculoDto, UpdateVeiculoDto } from './veiculos.dto';

@Injectable()
export class VeiculosService {
  private readonly filePath = join(process.cwd(), 'data', 'veiculos.json');

  private readData(): Veiculo[] {
    return JSON.parse(readFileSync(this.filePath, 'utf-8'));
  }

  private writeData(data: Veiculo[]): void {
    writeFileSync(this.filePath, JSON.stringify(data, null, 2));
  }

  findAll(): Veiculo[] {
    return this.readData();
  }

  findOne(id: string): Veiculo {
    const veiculo = this.readData().find((v) => v.id === id);
    
    if (!veiculo) throw new NotFoundException(`Veículo ${id} não encontrado`);

    return veiculo;
  }

  create(dto: CreateVeiculoDto): Veiculo {
    const veiculos = this.readData();
    const veiculo: Veiculo = { id: uuidv4(), ...dto };

    veiculos.push(veiculo);
    this.writeData(veiculos);
    return veiculo;
  }

  update(id: string, dto: UpdateVeiculoDto): Veiculo {
    const veiculos = this.readData();
    const index = veiculos.findIndex((v) => v.id === id);

    if (index === -1) throw new NotFoundException(`Veículo ${id} não encontrado`);

    veiculos[index] = { ...veiculos[index], ...dto };
    this.writeData(veiculos);
    return veiculos[index];
  }

  remove(id: string): void {
    const veiculos = this.readData();
    const index = veiculos.findIndex((v) => v.id === id);

    if (index === -1) throw new NotFoundException(`Veículo ${id} não encontrado`);

    veiculos.splice(index, 1);
    this.writeData(veiculos);
  }
}
