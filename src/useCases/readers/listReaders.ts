import type { Reader } from '@/entities/reader'
import type { ReadersRepository } from '@/repositories/readersRepository'

interface ListReadersDto {
  name?: string
  phoneNumber?: string
}

export class ListReadersUseCase {
  constructor(private readersRepository: ReadersRepository) {}

  async execute(data: ListReadersDto): Promise<Reader[]> {
    const readers = await this.readersRepository.listReaders(data)
    return readers
  }
}
