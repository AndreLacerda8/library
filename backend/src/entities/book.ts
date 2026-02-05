export type GenreEnum =
  | 'science fiction'
  | 'fantasy'
  | 'mystery'
  | 'biography'
  | 'romance'

export interface Book {
  id: string
  title: string
  author: string
  description: string
  genre: GenreEnum
  pages: number
  imageUrl: string
}
