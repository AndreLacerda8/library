import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

interface InputUseGenerateDescription {
  title: string
  author: string
}

export function useGenerateDescription(onSuccess: (description: string) => void) {
  return useMutation({
    mutationFn: async ({ title, author }: InputUseGenerateDescription) => {
      const result = await fetch('http://localhost:3333/books/description', {
        method: 'POST',
        body: JSON.stringify({
          title,
          author
        }),
        headers: {
          'Content-Type': 'application/json'
        }
      })
      const data = await result.json()
      if (result.status !== 200) {
        throw data
      }
      return data as { description: string }
    },
    onSuccess: (data) => {
      onSuccess(data.description)
    },
    onError(error: { error: string }) {
      const errorMessage = error.error === "Book not found." ? "Livro não encontrado" : "Ocorreu um erro ao gerar descrição"
      toast.error(errorMessage)
    }
  })
}
