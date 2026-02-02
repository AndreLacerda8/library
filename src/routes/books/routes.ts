import {
  addBookUseCase,
  generateBookDescriptionUseCase,
  listBooksUseCase,
} from '../../container'
import type { FastifyTypedInstance } from '../../types'
import {
  addBookSchema,
  generateBookDescriptionSchema,
  listBooksSchema,
} from './schemas'

export async function booksRoutes(app: FastifyTypedInstance) {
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

  app.post(
    '/books/description',
    {
      schema: {
        ...generateBookDescriptionSchema,
        tags: ['Books'],
        description: 'Generate book description',
      },
    },
    async (request, reply) => {
      try {
        const addedBook = await generateBookDescriptionUseCase.execute(
          request.body,
        )
        reply.status(200).send(addedBook)
      } catch (error) {
        if (error === 'Book not found.') {
          return reply.status(404).send({
            error,
          })
        }
      }
    },
  )
}
