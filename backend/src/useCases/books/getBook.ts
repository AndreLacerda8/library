import type { Book } from '@/entities/book'
import type { BooksRepository } from '@/repositories/booksRepository'

export class GetBookUseCase {
  constructor(private booksRepository: BooksRepository) {}

  async execute(id: string): Promise<Book> {
    const book = await this.booksRepository.getBookById(id)

    if (!book) {
      throw 'Book not found.'
    }

    return book
  }
}
