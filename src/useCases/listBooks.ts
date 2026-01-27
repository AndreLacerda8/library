import { booksTable } from '@/db/schema'
import type { Book } from '@/entities/book'
import { db } from '@/server'

interface ListBooksDto {
  title?: string
  author?: string
  genre?: string
}

export class ListBooksUseCase {
  async execute(data: ListBooksDto): Promise<Book[]> {
    console.log(data)
    const books = await db.select().from(booksTable)
    return books
  }
}
