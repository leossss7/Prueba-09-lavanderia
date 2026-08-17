import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DrizzleModule } from './drizzle/drizzle.module';
import { ClientesModule } from './clientes/clientes.module';
import { ServiciosModule } from './servicios/servicios.module';
import { OrdenesModule } from './ordenes/ordenes.module';
import { DetallesOrdenModule } from './detalles-orden/detalles-orden.module';

@Module({
  imports: [
    DrizzleModule,
    ClientesModule,
    ServiciosModule,
    OrdenesModule,
    DetallesOrdenModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}