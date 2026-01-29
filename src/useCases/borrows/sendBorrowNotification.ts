import type { Reader } from '@/entities/reader'

export class SendBorrowNotificationUseCase {
  async execute(data: Reader & { books: string[] }): Promise<void> {
    console.log('Sending notification to reader:', data)
  }
}
