import type { GenreEnum } from '@/types/books'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

interface InputUseAddNewBook {
  title: string
  author: string
  genre: GenreEnum
  pages: number
  imageUrl: string
  description: string
}

export function useAddNewBook(onSuccess: () => void) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: InputUseAddNewBook) => {
      const result = await fetch('http://localhost:3333/books', {
        method: 'POST',
        body: JSON.stringify(input),
        headers: {
          'Content-Type': 'application/json'
        }
      })
      const data = await result.json()
      if (result.status !== 201) {
        throw data
      }
      return data as { description: string }
    },
    onSuccess: () => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: ['books'] })
    },
    onError() {
      toast.error("Ocorreu um erro ao cadastrar livro")
    }
  })
}