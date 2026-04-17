import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateVeiculoDto {
  @IsString() @IsNotEmpty() placa: string;
  @IsString() @IsNotEmpty() chassi: string;
  @IsString() @IsNotEmpty() renavam: string;
  @IsString() @IsNotEmpty() modelo: string;
  @IsString() @IsNotEmpty() marca: string;
  @IsNumber() @IsNotEmpty() ano: number;
}

export class UpdateVeiculoDto {
  @IsString() @IsOptional() placa?: string;
  @IsString() @IsOptional() chassi?: string;
  @IsString() @IsOptional() renavam?: string;
  @IsString() @IsOptional() modelo?: string;
  @IsString() @IsOptional() marca?: string;
  @IsNumber() @IsOptional() ano?: number;
}
