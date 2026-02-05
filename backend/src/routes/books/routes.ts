import {
  addBookUseCase,
  generateBookDescriptionUseCase,
  getBookUseCase,
  getRecommendationsUseCase,
  listBooksUseCase,
} from '../../container'
import type { FastifyTypedInstance } from '../../types'
import {
  addBookSchema,
  generateBookDescriptionSchema,
  getBookSchema,
  getRecommendationsSchema,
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

  app.get(
    '/books/:id',
    {
      schema: {
        ...getBookSchema,
        tags: ['Books'],
        description: 'Get book by Id',
      },
    },
    async (request, reply) => {
      try {
        const book = await getBookUseCase.execute(request.params.id)
        reply.status(200).send(book)
      } catch (error) {
        console.log('ERROR ', error)
        if (error === 'Book not found.') {
          return reply.status(404).send({
            error,
          })
        }
      }
    },
  )

  app.post(
    '/books/description',
    {
      schema: {
        ...generateBookDescriptionSchema,
        tags: ['Books'],
        description: 'Generate book description by AI',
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

  app.post(
    '/books/recommendatios',
    {
      schema: {
        ...getRecommendationsSchema,
        tags: ['Books'],
        description: 'Get recommendations of books',
      },
    },
    async (request, reply) => {
      const recommendation = await getRecommendationsUseCase.execute(
        request.body,
      )
      reply.status(200).send(recommendation)
    },
  )
}
