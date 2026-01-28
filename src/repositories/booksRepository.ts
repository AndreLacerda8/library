import { and, ilike } from 'drizzle-orm'
import { db } from '@/db'
import { booksTable } from '@/db/schema'
import type { Book } from '@/entities/book'

interface InputListBooks {
  title?: string
  author?: string
  genre?: string
}

export class BooksRepository {
  async addBook(bookData: Omit<Book, 'id'>): Promise<Book> {
    const newBook = await db
      .insert(booksTable)
      .values({
        title: bookData.title,
        author: bookData.author,
        description: bookData.description,
        genre: bookData.genre,
        pages: bookData.pages,
      })
      .returning()

    return newBook[0]
  }

  async listBooks(filters: InputListBooks): Promise<Book[]> {
    const query = db
      .select()
      .from(booksTable)
      .where(
        and(
          filters.title
            ? ilike(booksTable.title, `%${filters.title}%`)
            : undefined,
          filters.author
            ? ilike(booksTable.author, `%${filters.author}%`)
            : undefined,
          filters.genre
            ? ilike(booksTable.genre, `%${filters.genre}%`)
            : undefined,
        ),
      )

    const books = await query
    return books
  }
}
