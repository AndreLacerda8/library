import type { Borrow } from '@/entities/borrow'
import type { BorrowsRepository } from '@/repositories/borrowsRepository'

interface CreateBorrowDto {
  bookId: string
  readerId: string
  returnDate: Date
}

export class CreateBorrowUseCase {
  constructor(private borrowsRepository: BorrowsRepository) {}

  async execute(data: CreateBorrowDto): Promise<Borrow> {
    const bookAlreadyBorrowed = await this.borrowsRepository.getLastBookBorrow(
      data.bookId,
    )

    if (bookAlreadyBorrowed && !bookAlreadyBorrowed.returned) {
      throw new Error('Book is already borrowed')
    }

    const newBorrow = await this.borrowsRepository.createBorrow({
      bookId: data.bookId,
      borrowDate: new Date(),
      readerId: data.readerId,
      returnDate: data.returnDate,
    })

    return newBorrow
  }
}
