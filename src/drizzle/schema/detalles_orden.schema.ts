import { pgTable, serial, integer, numeric, timestamp } from 'drizzle-orm/pg-core';
import { ordenes } from './ordenes.schema';
import { servicios } from './servicios.schema';

export const detallesOrden = pgTable('detalles_orden', {
  id: serial('id').primaryKey(),
  ordenId: integer('orden_id').references(() => ordenes.id).notNull(),
  servicioId: integer('servicio_id').references(() => servicios.id).notNull(),
  cantidad: integer('cantidad').notNull(),
  subtotal: numeric('subtotal', { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  deletedAt: timestamp('deleted_at'), // Borrado lógico
});