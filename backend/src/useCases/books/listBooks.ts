import type { GenreEnum } from '@/entities/book'
import type {
  BooksRepository,
  ResponseListBooks,
} from '@/repositories/booksRepository'

interface ListBooksDto {
  title?: string
  author?: string
  genre?: GenreEnum

  page?: number
  perPage?: number
}

export class ListBooksUseCase {
  constructor(private booksRepository: BooksRepository) {}

  async execute(data: ListBooksDto): Promise<ResponseListBooks> {
    const books = await this.booksRepository.listBooks(data)
    return books
  }
}
