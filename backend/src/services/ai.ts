import { GoogleGenAI } from '@google/genai'
import {
  ChatGoogleGenerativeAI,
  // GoogleGenerativeAIEmbeddings,
} from '@langchain/google-genai'

export class AiService {
  async invoke(prompt: string): Promise<string> {
    const llm = new ChatGoogleGenerativeAI({
      model: 'gemini-3-flash-preview',
    })

    const response = await llm.invoke(prompt)

    return response.content.toString()
  }

  async generateEmbeddings(content: string) {
    // Comentado pois o modelo foi descontinuado e o outro modelo recomendado estava gerando embedding de dimensions diferentes, gerando incompatibilidade com o banco
    // const embeddings = new GoogleGenerativeAIEmbeddings({
    //   model: "text-embedding-004",
    // });

    // const response = await embeddings.embedQuery(content);
    // return response
    const ai = new GoogleGenAI({});

    const response = await ai.models.embedContent({
      model: 'gemini-embedding-001',
      contents: content,
      config: {
        outputDimensionality: 768,
      }
    });
    console.log("response ", response)

    return response.embeddings?.[0].values
  }
}
