import { pgTable, serial, varchar, text, timestamp } from 'drizzle-orm/pg-core';

export const clientes = pgTable('clientes', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 100 }).notNull(),
  telefono: varchar('telefono', { length: 20 }),
  direccion: text('direccion'),
  createdAt: timestamp('created_at').defaultNow(),
});