import type { AiService } from '@/services/ai'

interface InputGenerateBookDescription {
  title: string
  author: string
}

export class GenerateBookDescriptionUseCase {
  constructor(private aiService: AiService) {}

  async execute(
    data: InputGenerateBookDescription,
  ): Promise<{ description: string }> {
    const prompt = `
      You will receive a book title and an author.

      Search for a book that exactly matches both.

      - If an exact match is found, return a description with up to 200 words.
      - The description must be written in the same language as the book title.
      - If no exact match is found, return exactly: "Book not found."

      Do not guess, infer, or describe similar books.

      Input:
      Title: "${data.title}"
      Author: "${data.author}"
      `

    const response = await this.aiService.invoke(prompt)

    if (response === 'Book not found.') {
      throw response
    }

    return {
      description: response,
    }
  }
}
