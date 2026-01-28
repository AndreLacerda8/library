import type { Borrow } from '@/entities/borrow'
import type { BorrowsRepository } from '@/repositories/borrowsRepository'

interface ReturnBorrowDto {
  bookId: string
  readerId: string
}

export class ReturnBorrowUseCase {
  constructor(private borrowsRepository: BorrowsRepository) {}

  async execute(data: ReturnBorrowDto): Promise<Borrow> {
    const borrow = await this.borrowsRepository.getLastBookBorrow(data.bookId)

    if (!borrow || borrow.returned) {
      throw new Error('No active borrow found for this book')
    }

    if (borrow.readerId !== data.readerId) {
      throw new Error('This reader did not borrow the book')
    }

    const updatedBorrow = await this.borrowsRepository.updateBorrowReturnStatus(
      borrow.id,
      true,
    )

    return updatedBorrow
  }
}
