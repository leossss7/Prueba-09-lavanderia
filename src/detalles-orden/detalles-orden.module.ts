import { Module } from '@nestjs/common';
import { DetallesOrdenController } from './detalles-orden.controller';
import { DetallesOrdenService } from './detalles-orden.service';

@Module({
  controllers: [DetallesOrdenController],
  providers: [DetallesOrdenService],
})
export class DetallesOrdenModule {}