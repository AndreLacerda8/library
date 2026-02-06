import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

export interface ResponseBooksRecommendations {
  message: string
  recommendations: Array<{ title: string; description: string }>
}

export function useBooksRecommendations(onSuccess: (description: ResponseBooksRecommendations) => void) {
  return useMutation({
    mutationFn: async (message: string) => {
      const result = await fetch('http://localhost:3333/books/recommendatios', {
        method: 'POST',
        body: JSON.stringify({
          message
        }),
        headers: {
          'Content-Type': 'application/json'
        }
      })
      const data = await result.json()
      if (result.status !== 200) {
        throw data
      }
      return data as ResponseBooksRecommendations
    },
    onSuccess: (data) => {
      onSuccess(data)
    },
    onError() {
      toast.error("Ocorreu um erro ao gerar recomendações")
    }
  })
}