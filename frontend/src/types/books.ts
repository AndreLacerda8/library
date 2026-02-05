export type GenreEnum =
  | 'science fiction'
  | 'fantasy'
  | 'mystery'
  | 'biography'
  | 'romance'

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  pages: number;
  genre: GenreEnum;
  imageUrl: string;
}

export interface BookFormData {
  title: string;
  author: string;
  genre: string;
  pages: number;
  imageUrl: string;
  description: string;
}

export const GENRES = [
  "Ficção Científica",
  "Fantasia",
  "Mistério",
  "Biografia",
  "Romance",
] as const;

export type Genre = typeof GENRES[number];
