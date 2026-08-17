import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { servicios } from '../drizzle/schema';
import { CreateServicioDto } from './dto/create-servicio.dto';

@Injectable()
export class ServiciosService {
  constructor(private readonly drizzle: DrizzleService) {}

  async create(dto: CreateServicioDto) {
    const [nuevo] = await this.drizzle.db.insert(servicios).values({
      nombre: dto.nombre,
      precioBase: dto.precioBase.toString(),
    }).returning();
    return nuevo;
  }

  async findAll() {
    return await this.drizzle.db.select().from(servicios);
  }
}