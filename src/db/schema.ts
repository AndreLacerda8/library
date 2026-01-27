import {
  integer,
  pgEnum,
  pgTable,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core'

const genreEnum = pgEnum('genre', [
  'science fiction',
  'fantasy',
  'mystery',
  'biography',
  'romance',
])

export const booksTable = pgTable('books', {
  id: uuid().primaryKey().defaultRandom(),
  title: varchar().notNull(),
  author: varchar().notNull(),
  description: varchar().notNull(),
  pages: integer().notNull(),
  genre: genreEnum().notNull(),
  created_at: timestamp().defaultNow(),
  updated_at: timestamp()
    .defaultNow()
    .$onUpdateFn(() => new Date()),
})
