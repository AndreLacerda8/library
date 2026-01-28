import type { Book, GenreEnum } from '@/entities/book'
import type { BooksRepository } from '@/repositories/booksRepository'

interface ListBooksDto {
  title?: string
  author?: string
  genre?: GenreEnum
}

export class ListBooksUseCase {
  constructor(private booksRepository: BooksRepository) {}

  async execute(data: ListBooksDto): Promise<Book[]> {
    const books = await this.booksRepository.listBooks(data)
    return books
  }
}
