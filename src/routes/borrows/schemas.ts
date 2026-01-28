import z from 'zod'

export const createBorrowSchema = {
  body: z.object({
    bookId: z.string().nonempty(),
    readerId: z.string().nonempty(),
    returnDate: z.string(),
  }),
}

export const returnBorrowSchema = {
  body: z.object({
    bookId: z.string().nonempty(),
    readerId: z.string().nonempty(),
  }),
}

export const listBorrowsSchema = {
  querystring: z.object({
    bookId: z.string().optional(),
    readerId: z.string().optional(),
  }),
}
