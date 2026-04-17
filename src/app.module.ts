import { Module } from '@nestjs/common';
import { VeiculosModule } from './veiculos/veiculos.module';

@Module({
  imports: [VeiculosModule],
})
export class AppModule {}
