import type { Borrow } from '@/entities/borrow'
import type { BorrowsRepository } from '@/repositories/borrowsRepository'

interface ListBorrowsDto {
  bookId?: string
  readerId?: string
}

export class ListBorrowsUseCase {
  constructor(private borrowsRepository: BorrowsRepository) {}

  async execute(data: ListBorrowsDto): Promise<Borrow[]> {
    const borrows = await this.borrowsRepository.listBorrows({
      ...data,
      returned: false,
    })
    return borrows
  }
}
