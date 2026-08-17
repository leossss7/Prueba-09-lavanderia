import { pgTable, serial, varchar, numeric, timestamp } from 'drizzle-orm/pg-core';

export const servicios = pgTable('servicios', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 100 }).notNull(),
  precioBase: numeric('precio_base', { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});