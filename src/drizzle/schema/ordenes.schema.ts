import { pgTable, serial, integer, varchar, numeric, timestamp } from 'drizzle-orm/pg-core';
import { clientes } from './clientes.schema';

export const ordenes = pgTable('ordenes', {
  id: serial('id').primaryKey(),
  clienteId: integer('cliente_id').references(() => clientes.id).notNull(),
  estado: varchar('estado', { length: 30 }).default('PENDIENTE').notNull(),
  total: numeric('total', { precision: 10, scale: 2 }).default('0.00').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  deletedAt: timestamp('deleted_at'),
});