import {
  ChatGoogleGenerativeAI,
  GoogleGenerativeAIEmbeddings,
} from '@langchain/google-genai'

export class AiService {
  async invoke(prompt: string): Promise<string> {
    const llm = new ChatGoogleGenerativeAI({
      model: 'gemini-2.5-flash-lite',
    })

    const response = await llm.invoke(prompt)

    return response.content.toString()
  }

  async generateEmbeddings(content: string) {
    const embeddings = new GoogleGenerativeAIEmbeddings({
      model: 'text-embedding-004',
    })
    const response = await embeddings.embedQuery(content)
    return response
  }
}
