import { and, ilike } from 'drizzle-orm'
import { db } from '@/db'
import { readersTable } from '@/db/schema'
import type { Reader } from '@/entities/reader'

interface InputListReaders {
  name?: string
  phoneNumber?: string
}

export class ReadersRepository {
  async addReader(readerData: Omit<Reader, 'id'>): Promise<Reader> {
    const newReader = await db
      .insert(readersTable)
      .values({
        name: readerData.name,
        phoneNumber: readerData.phoneNumber,
      })
      .returning()

    return newReader[0]
  }

  async listReaders(filters: InputListReaders): Promise<Reader[]> {
    const query = db
      .select()
      .from(readersTable)
      .where(
        and(
          filters.name
            ? ilike(readersTable.name, `%${filters.name}%`)
            : undefined,
          filters.phoneNumber
            ? ilike(readersTable.phoneNumber, `%${filters.phoneNumber}%`)
            : undefined,
        ),
      )

    const readers = await query
    return readers
  }
}
