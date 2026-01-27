import { BooksRepository } from './repositories/booksRepository'
import { AddBookUseCase } from './useCases/addBook'
import { ListBooksUseCase } from './useCases/listBooks'

const booksRepository = new BooksRepository()

export const addBookUseCase = new AddBookUseCase(booksRepository)
export const listBooksUseCase = new ListBooksUseCase(booksRepository)
