import { BooksRepository } from './repositories/booksRepository'
import { BorrowsRepository } from './repositories/borrowsRepository'
import { ReadersRepository } from './repositories/readersRepository'
import { AiService } from './services/ai'
import { QueueService } from './services/queue'
import { AddBookUseCase } from './useCases/books/addBook'
import { GenerateBookDescriptionUseCase } from './useCases/books/generateBookDescription'
import { GetBookUseCase } from './useCases/books/getBook'
import { GetRecommendationsUseCase } from './useCases/books/getRecommendations'
import { ListBooksUseCase } from './useCases/books/listBooks'
import { CreateBorrowUseCase } from './useCases/borrows/createBorrow'
import { GetTodayReturnsBorrw } from './useCases/borrows/getTodayReturnsBorrow'
import { ListBorrowsUseCase } from './useCases/borrows/listBorrows'
import { ReturnBorrowUseCase } from './useCases/borrows/returnBorrow'
import { SendBorrowNotificationUseCase } from './useCases/borrows/sendBorrowNotification'
import { AddReaderUseCase } from './useCases/readers/addReader'
import { ListReadersUseCase } from './useCases/readers/listReaders'

const booksRepository = new BooksRepository()
const aiService = new AiService()
export const addBookUseCase = new AddBookUseCase(booksRepository, aiService)
export const listBooksUseCase = new ListBooksUseCase(booksRepository)
export const getBookUseCase = new GetBookUseCase(booksRepository)
export const generateBookDescriptionUseCase =
  new GenerateBookDescriptionUseCase(aiService)
export const getRecommendationsUseCase = new GetRecommendationsUseCase(
  booksRepository,
  aiService,
)

const readersRepository = new ReadersRepository()
export const addReaderUseCase = new AddReaderUseCase(readersRepository)
export const listReadersUseCase = new ListReadersUseCase(readersRepository)

const borrowsRepository = new BorrowsRepository()
export const queueService = new QueueService()
export const createBorrowUseCase = new CreateBorrowUseCase(borrowsRepository)
export const returnBorrowUseCase = new ReturnBorrowUseCase(borrowsRepository)
export const listBorrowsUseCase = new ListBorrowsUseCase(borrowsRepository)
export const getTodayReturnsBorrw = new GetTodayReturnsBorrw(
  borrowsRepository,
  queueService,
)
export const sendBorrowNotificationUseCase = new SendBorrowNotificationUseCase()
