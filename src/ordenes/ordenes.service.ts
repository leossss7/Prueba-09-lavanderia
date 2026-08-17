import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { ordenes, clientes } from '../drizzle/schema';
import { CreateOrdenDto } from './dto/create-orden.dto';
import { UpdateOrdenDto } from './dto/update-orden.dto';
import { eq, isNull, and } from 'drizzle-orm';

@Injectable()
export class OrdenesService {
  constructor(private readonly drizzle: DrizzleService) {}

  async create(dto: CreateOrdenDto) {
    // Validar que el cliente exista
    const [cliente] = await this.drizzle.db.select().from(clientes).where(eq(clientes.id, dto.clienteId));
    if (!cliente) {
      throw new ConflictException('El cliente especificado no existe');
    }

    const [nueva] = await this.drizzle.db.insert(ordenes).values({
      clienteId: dto.clienteId,
      estado: dto.estado || 'PENDIENTE',
      total: dto.total ? dto.total.toString() : '0.00',
    }).returning();
    return nueva;
  }

  async findAll() {
    // Solo devuelve registros que no tienen borrado lógico
    return await this.drizzle.db.select().from(ordenes).where(isNull(ordenes.deletedAt));
  }

  async findOne(id: number) {
    const [orden] = await this.drizzle.db.select().from(ordenes).where(and(eq(ordenes.id, id), isNull(ordenes.deletedAt)));
    if (!orden) throw new NotFoundException(`Orden con id ${id} no encontrada`);
    return orden;
  }

  async update(id: number, dto: UpdateOrdenDto) {
    await this.findOne(id);
    const [actualizada] = await this.drizzle.db.update(ordenes)
      .set({
        ...dto,
        total: dto.total ? dto.total.toString() : undefined,
      })
      .where(eq(ordenes.id, id))
      .returning();
    return actualizada;
  }

  async remove(id: number) {
    await this.findOne(id);
    // Borrado lógico con deletedAt
    const [eliminada] = await this.drizzle.db.update(ordenes)
      .set({ deletedAt: new Date() })
      .where(eq(ordenes.id, id))
      .returning();
    return { message: 'Orden eliminada', id: eliminada.id };
  }
}