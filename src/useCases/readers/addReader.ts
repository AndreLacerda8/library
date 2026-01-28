import type { Reader } from '@/entities/reader'
import type { ReadersRepository } from '@/repositories/readersRepository'

interface AddReaderDto {
  name: string
  phoneNumber: string
}

export class AddReaderUseCase {
  constructor(private readersRepository: ReadersRepository) {}

  async execute(data: AddReaderDto): Promise<Reader> {
    const newReader = await this.readersRepository.addReader(data)
    return newReader
  }
}
