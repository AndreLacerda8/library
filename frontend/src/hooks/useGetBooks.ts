import type { Book, GenreEnum } from '@/types/books'
import { useQuery } from '@tanstack/react-query'

interface InputUseGetBooks {
  page: number
  perPage: number
  title?: string
  genre?: GenreEnum | null
}

export function useGetBooks({ page, perPage, genre, title }: InputUseGetBooks) {
  const query = useQuery({ queryKey: ['books', page, perPage, genre, title], queryFn: async () => {
    const result = await fetch(`http://localhost:3333/books?page=${page}&perPage=${perPage}${genre ? `&genre=${genre}` : ''}${title ? `&title=${title}` : ''}`)
    const data = await result.json()
    return data as { data: Book[]; page: number; perPage: number; totalPages: number }
  } })

  return query
}