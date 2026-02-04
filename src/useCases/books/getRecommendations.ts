import type { BooksRepository } from '@/repositories/booksRepository'
import type { AiService } from '@/services/ai'

export class GetRecommendationsUseCase {
  constructor(
    private booksRepository: BooksRepository,
    private aiService: AiService,
  ) {}

  async execute(input: {
    message: string
  }): Promise<{ recommendations: string }> {
    const messageEmbeddings = await this.aiService.generateEmbeddings(
      input.message,
    )
    const embeddingsAsString = `[${messageEmbeddings.join(',')}]`

    const books =
      await this.booksRepository.getBooksByEmbeddings(embeddingsAsString)

    const formatedListBooks = books
      .map((book) => `- Título: ${book.title}, Descrição: ${book.description}`)
      .join('\n')
    console.log('formatedListBooks ', formatedListBooks)

    const prompt = `
      Recommend books from the list below based on the user's preference.

      User preference:
      "${input.message}"

      Available books:
      ${formatedListBooks}

      Rules:
      - Only recommend books from the list
      - Explain briefly why
      - Same language as user
      - If none of the books make much sense for what the user wants, reply: There isn't a book that quite fits this profile, but try these below then give a recommendation.
    `

    const recommendations = await this.aiService.invoke(prompt)

    return {
      recommendations,
    }
  }
}
