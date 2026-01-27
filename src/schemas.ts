import z from 'zod'

export const addBookSchema = {
  body: z.object({
    title: z.string(),
    author: z.string(),
    description: z.string(),
    publishedYear: z.number().int().positive(),
    genre: z.string(),
    pages: z.number().int().positive(),
  }),
}

export const listBooksSchema = {
  querystring: z.object({
    title: z.string().optional(),
    author: z.string().optional(),
    genre: z.string().optional(),
  }),
}
