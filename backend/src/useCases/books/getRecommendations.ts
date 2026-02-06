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
    const embeddingsAsString = `[${messageEmbeddings?.join(',')}]`

    const books =
      await this.booksRepository.getBooksByEmbeddings(embeddingsAsString)

    const formatedListBooks = books
      .map((book) => `- Título: ${book.title}, Descrição: ${book.description}`)
      .join('\n')
    console.log('formatedListBooks ', formatedListBooks)

    const prompt = `
      You are a book recommendation assistant.

      A user is looking for book suggestions with the following preference:
      "${input.message}"

      Below is a list of books available in the library. You must ONLY use these books.

      Available books:
      ${formatedListBooks}

      Instructions:
      - Recommend the books that best match the user's preference.
      - Use ONLY the books provided above.
      - Explain briefly why each book was chosen.
      - Write the response in the same language as the user's message.
      - If none of the books are a strong match, still recommend the closest ones and explain that they are approximate matches.

      Output format:
      Return ONLY a valid JSON object in the following structure. Do NOT include any extra text, markdown, or explanation outside the JSON.

      {
        "message": "A short and simple explanation of the recommendation based on the user's request",
        "recommendations": [
          {
            "title": "Book title",
            "description": "Brief explanation of why this book fits the user's preference"
          }
        ]
      }
    `

    const recommendations = await this.aiService.invoke(prompt)
    const response = JSON.parse(recommendations.replaceAll("```json", "").replaceAll("```", ""))

    return response
  }
}
