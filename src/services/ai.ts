import { ChatGoogleGenerativeAI } from '@langchain/google-genai'

export class AiService {
  async invoke(prompt: string): Promise<string> {
    const llm = new ChatGoogleGenerativeAI({
      model: 'gemini-2.5-flash-lite',
    })

    const response = await llm.invoke(prompt)

    return response.content.toString()
  }
}
