import { Injectable } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { clientes } from '../drizzle/schema';
import { CreateClienteDto } from './dto/create-cliente.dto';

@Injectable()
export class ClientesService {
  constructor(private readonly drizzle: DrizzleService) {}

  async create(dto: CreateClienteDto) {
    const [nuevo] = await this.drizzle.db.insert(clientes).values(dto).returning();
    return nuevo;
  }

  async findAll() {
    return await this.drizzle.db.select().from(clientes);
  }
}