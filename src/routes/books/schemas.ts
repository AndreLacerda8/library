import z from 'zod'

const genreEnum = z.enum([
  'science fiction',
  'fantasy',
  'mystery',
  'biography',
  'romance',
])

export const addBookSchema = {
  body: z.object({
    title: z.string().nonempty(),
    author: z.string().nonempty(),
    imageUrl: z.string().nonempty(),
    description: z.string().nonempty(),
    genre: genreEnum.nonoptional(),
    pages: z.int().positive(),
  }),
}

export const listBooksSchema = {
  querystring: z.object({
    title: z.string().optional(),
    author: z.string().optional(),
    genre: genreEnum.optional(),
    page: z
      .transform((value) =>
        Number.isInteger(Number(value)) ? Number(value) : undefined,
      )
      .optional(),
    perPage: z
      .transform((value) =>
        Number.isInteger(Number(value)) ? Number(value) : undefined,
      )
      .optional(),
  }),
}

export const getBookSchema = {
  params: z.object({
    id: z.uuid(),
  }),
}

export const generateBookDescriptionSchema = {
  body: z.object({
    title: z.string(),
    author: z.string(),
  }),
}

export const getRecommendationsSchema = {
  body: z.object({
    message: z.string(),
  }),
}
