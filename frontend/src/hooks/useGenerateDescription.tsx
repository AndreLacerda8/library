import { useMutation } from '@tanstack/react-query'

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
      return data as { description: string }
    },
    onSuccess: (data) => {
      onSuccess(data.description)
    }
  })
}