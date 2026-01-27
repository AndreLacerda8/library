import { integer, pgTable, uuid, varchar } from 'drizzle-orm/pg-core'

export const booksTable = pgTable('books', {
  id: uuid().primaryKey().defaultRandom(),
  title: varchar().notNull(),
  author: varchar().notNull(),
  description: varchar().notNull(),
  publishedYear: integer().notNull(),
  pages: integer().notNull(),
  genre: varchar().notNull(),
})
