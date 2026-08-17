import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { DrizzleService } from '../drizzle/drizzle.service';
import { detallesOrden, ordenes, servicios } from '../drizzle/schema';
import { CreateDetalleDto } from './dto/create-detalle.dto';
import { UpdateDetalleDto } from './dto/update-detalle.dto';
import { eq, isNull, and } from 'drizzle-orm';

@Injectable()
export class DetallesOrdenService {
  constructor(private readonly drizzle: DrizzleService) {}

  async create(dto: CreateDetalleDto) {
    const [orden] = await this.drizzle.db.select().from(ordenes).where(and(eq(ordenes.id, dto.ordenId), isNull(ordenes.deletedAt)));
    if (!orden) throw new ConflictException('La orden especificada no existe');

    const [servicio] = await this.drizzle.db.select().from(servicios).where(eq(servicios.id, dto.servicioId));
    if (!servicio) throw new ConflictException('El servicio no existe');

    const [nuevo] = await this.drizzle.db.insert(detallesOrden).values({
      ordenId: dto.ordenId,
      servicioId: dto.servicioId,
      cantidad: dto.cantidad,
      subtotal: dto.subtotal.toString(),
    }).returning();
    return nuevo;
  }

  async findAll() {
    return await this.drizzle.db.select().from(detallesOrden).where(isNull(detallesOrden.deletedAt));
  }

  async findOne(id: number) {
    const [detalle] = await this.drizzle.db.select().from(detallesOrden).where(and(eq(detallesOrden.id, id), isNull(detallesOrden.deletedAt)));
    if (!detalle) throw new NotFoundException(`Detalle con id ${id} no encontrado`);
    return detalle;
  }

  async update(id: number, dto: UpdateDetalleDto) {
    await this.findOne(id);
    const [actualizado] = await this.drizzle.db.update(detallesOrden)
      .set({
        ...dto,
        subtotal: dto.subtotal ? dto.subtotal.toString() : undefined,
      })
      .where(eq(detallesOrden.id, id))
      .returning();
    return actualizado;
  }

  async remove(id: number) {
    await this.findOne(id);
    const [eliminado] = await this.drizzle.db.update(detallesOrden)
      .set({ deletedAt: new Date() })
      .where(eq(detallesOrden.id, id))
      .returning();
    return { message: 'Detalle eliminado', id: eliminado.id };
  }
}