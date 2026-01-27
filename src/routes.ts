import { addBookSchema, listBooksSchema } from './schemas'
import type { FastifyTypedInstance } from './types'
import { AddBookUseCase } from './useCases/addBook'
import { ListBooksUseCase } from './useCases/listBooks'

const addBookUseCase = new AddBookUseCase()
const listBooksUseCase = new ListBooksUseCase()

export async function routes(app: FastifyTypedInstance) {
  app.post(
    '/books',
    {
      schema: {
        ...addBookSchema,
        tags: ['Books'],
        description: 'Add a new book to the collection',
      },
    },
    async (request, reply) => {
      const addedBook = await addBookUseCase.execute(request.body)
      reply.status(201).send(addedBook)
    },
  )

  app.get(
    '/books',
    {
      schema: {
        ...listBooksSchema,
        tags: ['Books'],
        description: 'Retrieve a list of books with optional filters',
      },
    },
    async (request, reply) => {
      const books = await listBooksUseCase.execute(request.query)
      reply.status(200).send(books)
    },
  )
}
