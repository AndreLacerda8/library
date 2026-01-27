import { integer, pgTable, uuid, varchar } from 'drizzle-orm/pg-core'

export const booksTable = pgTable('books', {
  id: uuid().primaryKey().defaultRandom(),
  title: varchar().notNull(),
  author: varchar().notNull(),
  description: varchar().notNull(),
  pages: integer().notNull(),
  genre: varchar().notNull(),
})
