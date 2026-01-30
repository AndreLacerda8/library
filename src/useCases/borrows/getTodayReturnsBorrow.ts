import type { Reader } from '@/entities/reader'
import type { BorrowsRepository } from '@/repositories/borrowsRepository'
import type { QueueService } from '@/services/queue'

export class GetTodayReturnsBorrw {
  constructor(
    private borrowsRepository: BorrowsRepository,
    private queueService: QueueService,
  ) {}

  async execute() {
    const today = new Date().toISOString().split('T')[0]

    const borrowsDueToday = await this.borrowsRepository.getBorrowsByReturnDate(
      new Date(today),
    )

    const readers: (Reader & { books: string[] })[] = []
    for (const borrow of borrowsDueToday) {
      const readerIndex = readers.findIndex((r) => r.id === borrow.readers.id)
      if (readerIndex >= 0) {
        readers[readerIndex].books.push(borrow.books.title)
      } else {
        readers.push({
          id: borrow.readers.id,
          name: borrow.readers.name,
          phoneNumber: borrow.readers.phoneNumber,
          books: [borrow.books.title],
        })
      }
    }

    await this.queueService.start()
    for (const reader of readers) {
      this.queueService.sendMessage({
        queue: 'notifications',
        message: JSON.stringify(reader),
      })
    }
  }
}
