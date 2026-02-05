import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  timestamp,
  uuid,
  varchar,
  vector,
} from 'drizzle-orm/pg-core'

export const genreEnum = pgEnum('genre_enum', [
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
  embeddings: vector({ dimensions: 768 }).notNull(),
  pages: integer().notNull(),
  genre: genreEnum().notNull(),
  imageUrl: varchar('image_url').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at')
    .defaultNow()
    .$onUpdateFn(() => new Date()),
})

export const readersTable = pgTable('readers', {
  id: uuid().primaryKey().defaultRandom(),
  name: varchar().notNull(),
  phoneNumber: varchar('phone_number').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at')
    .defaultNow()
    .$onUpdateFn(() => new Date()),
})

export const borrowsTable = pgTable('borrows', {
  id: uuid().primaryKey().defaultRandom(),
  bookId: uuid('book_id')
    .references(() => booksTable.id)
    .notNull(),
  readerId: uuid('reader_id')
    .references(() => readersTable.id)
    .notNull(),
  borrowDate: timestamp('borrow_date').notNull(),
  returnDate: timestamp('return_date').notNull(),
  returned: boolean().default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at')
    .defaultNow()
    .$onUpdateFn(() => new Date()),
})
