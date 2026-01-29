import { connect } from 'amqplib'
import type { Reader } from '@/entities/reader'
import type { BorrowsRepository } from '@/repositories/borrowsRepository'

export class GetTodayReturnsBorrw {
  constructor(private borrowsRepository: BorrowsRepository) {}

  async execute() {
    // const today = new Date().toISOString().split('T')[0]

    const borrowsDueToday = await this.borrowsRepository.getBorrowsByReturnDate(
      new Date('2026-02-10'),
    )

    console.log('borrowsDueToday ', borrowsDueToday)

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

    console.log('readers ', readers)
    const connection = await connect('amqp://library-rabbitmq')
    const channel = await connection.createChannel()
    await channel.assertQueue('notifications')
    for (const reader of readers) {
      channel.sendToQueue(
        'notifications',
        Buffer.from(JSON.stringify(JSON.stringify(reader))),
      )
    }
  }
}
