import z from 'zod'

export const addReaderSchema = {
  body: z.object({
    name: z.string().nonempty(),
    phoneNumber: z.string().nonempty(),
  }),
}

export const listReadersSchema = {
  querystring: z.object({
    name: z.string().optional(),
    phoneNumber: z.string().optional(),
  }),
}
