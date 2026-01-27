import { booksTable } from '@/db/schema'
import type { Book } from '@/entities/book'
import { db } from '@/server'

interface AddBookDto {
  title: string
  author: string
  description: string
  publishedYear: number
  genre: string
  pages: number
}

export class AddBookUseCase {
  async execute(data: AddBookDto): Promise<Book> {
    const newBook = await db
      .insert(booksTable)
      .values({
        title: data.title,
        author: data.author,
        description: data.description,
        publishedYear: data.publishedYear,
        genre: data.genre,
        pages: data.pages,
      })
      .returning()

    return newBook[0]
  }
}
