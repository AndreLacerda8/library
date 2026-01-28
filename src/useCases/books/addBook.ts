import type { Book, GenreEnum } from '@/entities/book'
import type { BooksRepository } from '@/repositories/booksRepository'

interface AddBookDto {
  title: string
  author: string
  description: string
  genre: GenreEnum
  pages: number
}

export class AddBookUseCase {
  constructor(private booksRepository: BooksRepository) {}

  async execute(data: AddBookDto): Promise<Book> {
    const newBook = await this.booksRepository.addBook(data)
    return newBook
  }
}
