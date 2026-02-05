import type { Book, GenreEnum } from '@/entities/book'
import type { BooksRepository } from '@/repositories/booksRepository'
import type { AiService } from '@/services/ai'

interface AddBookDto {
  title: string
  author: string
  description: string
  genre: GenreEnum
  pages: number
  imageUrl: string
}

export class AddBookUseCase {
  constructor(
    private booksRepository: BooksRepository,
    private aiService: AiService,
  ) {}

  async execute(data: AddBookDto): Promise<Book> {
    const mapGenre: Record<GenreEnum, string> = {
      'science fiction': 'Ficção científica',
      fantasy: 'Fantasia',
      mystery: 'Mistério',
      biography: 'Biografia',
      romance: 'Romance',
    }

    const embeddings = await this.aiService.generateEmbeddings(
      ` Título: ${data.title}. Autor: ${data.author}. Descrição: ${data.description}. Gênero: ${mapGenre[data.genre]}`,
    )

    const newBook = await this.booksRepository.addBook({
      author: data.author,
      description: data.description,
      genre: data.genre,
      pages: data.pages,
      title: data.title,
      imageUrl: data.imageUrl,
      embeddings,
    })
    return newBook
  }
}
