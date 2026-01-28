import { and, desc, eq } from 'drizzle-orm'
import { db } from '@/db'
import { borrowsTable } from '@/db/schema'
import type { Borrow } from '@/entities/borrow'

export class BorrowsRepository {
  async createBorrow(
    borrowData: Omit<Borrow, 'id' | 'returned' | 'createdAt' | 'updatedAt'>,
  ): Promise<Borrow> {
    const newBorrow = await db
      .insert(borrowsTable)
      .values({
        bookId: borrowData.bookId,
        readerId: borrowData.readerId,
        borrowDate: borrowData.borrowDate,
        returnDate: borrowData.returnDate,
      })
      .returning()

    return newBorrow[0]
  }

  async getLastBookBorrow(bookId: string): Promise<Borrow | null> {
    const query = db
      .select()
      .from(borrowsTable)
      .orderBy(desc(borrowsTable.borrowDate))
      .where(eq(borrowsTable.bookId, bookId))

    const borrow = await query
    return borrow[0] || null
  }

  async updateBorrowReturnStatus(
    borrowId: string,
    returned: boolean,
  ): Promise<Borrow> {
    const updatedBorrow = await db
      .update(borrowsTable)
      .set({ returned })
      .where(eq(borrowsTable.id, borrowId))
      .returning()

    return updatedBorrow[0]
  }

  async listBorrows(filters: {
    bookId?: string
    readerId?: string
    returned?: boolean
  }): Promise<Borrow[]> {
    const query = db
      .select()
      .from(borrowsTable)
      .where(
        and(
          filters.returned || filters.returned === false
            ? eq(borrowsTable.returned, filters.returned)
            : undefined,
          filters.bookId ? eq(borrowsTable.bookId, filters.bookId) : undefined,
          filters.readerId
            ? eq(borrowsTable.readerId, filters.readerId)
            : undefined,
        ),
      )

    const borrows = await query
    return borrows
  }
}
