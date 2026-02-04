import { and, eq, ilike, sql } from 'drizzle-orm'
import { db } from '@/db'
import { booksTable } from '@/db/schema'
import type { Book, GenreEnum } from '@/entities/book'

interface InputListBooks {
  title?: string
  author?: string
  genre?: GenreEnum

  page?: number
  perPage?: number
}

export interface ResponseListBooks {
  data: Book[]
  page: number
  perPage: number
  totalPages: number
}

export class BooksRepository {
  async addBook(
    bookData: Omit<Book & { embeddings: number[] }, 'id'>,
  ): Promise<Book> {
    const newBook = await db
      .insert(booksTable)
      .values({
        title: bookData.title,
        author: bookData.author,
        description: bookData.description,
        genre: bookData.genre,
        pages: bookData.pages,
        embeddings: bookData.embeddings,
        imageUrl: bookData.imageUrl,
      })
      .returning()

    return newBook[0]
  }

  async listBooks(filters: InputListBooks): Promise<ResponseListBooks> {
    const page = filters.page || 1
    const perPage = filters.perPage || 10

    const query = db
      .select({
        id: booksTable.id,
        title: booksTable.title,
        author: booksTable.author,
        description: booksTable.description,
        genre: booksTable.genre,
        pages: booksTable.pages,
        imageUrl: booksTable.imageUrl,
      })
      .from(booksTable)
      .where(
        and(
          filters.title
            ? ilike(booksTable.title, `%${filters.title}%`)
            : undefined,
          filters.author
            ? ilike(booksTable.author, `%${filters.author}%`)
            : undefined,
          filters.genre ? eq(booksTable.genre, filters.genre) : undefined,
        ),
      )
      .offset((page - 1) * perPage)
      .limit(perPage)

    const totalBooks = await db.$count(
      booksTable,
      and(
        filters.title
          ? ilike(booksTable.title, `%${filters.title}%`)
          : undefined,
        filters.author
          ? ilike(booksTable.author, `%${filters.author}%`)
          : undefined,
        filters.genre ? eq(booksTable.genre, filters.genre) : undefined,
      ),
    )

    const books = await query
    return {
      data: books,
      page,
      perPage,
      totalPages: Math.ceil(totalBooks / perPage),
    }
  }

  async getBooksByEmbeddings(embeddings: string) {
    const books = await db
      .select({
        id: booksTable.id,
        title: booksTable.title,
        description: booksTable.description,
        similarity: sql<number>`1 - (${booksTable.embeddings} <=> ${embeddings}::vector)`,
      })
      .from(booksTable)
      .orderBy(sql`${booksTable.embeddings} <=> ${embeddings}::vector`)
      .limit(5)

    return books
  }
}
