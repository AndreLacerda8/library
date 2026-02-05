import {
  createBorrowUseCase,
  listBorrowsUseCase,
  returnBorrowUseCase,
} from '../../container'
import type { FastifyTypedInstance } from '../../types'
import {
  createBorrowSchema,
  listBorrowsSchema,
  returnBorrowSchema,
} from './schemas'

export async function borrowsRoutes(app: FastifyTypedInstance) {
  app.post(
    '/borrows',
    {
      schema: {
        ...createBorrowSchema,
        tags: ['Borrows'],
        description: 'Create a new borrow',
      },
    },
    async (request, reply) => {
      const createdBorrow = await createBorrowUseCase.execute({
        bookId: request.body.bookId,
        readerId: request.body.readerId,
        returnDate: new Date(request.body.returnDate),
      })
      reply.status(201).send(createdBorrow)
    },
  )

  app.patch(
    '/borrows/return',
    {
      schema: {
        ...returnBorrowSchema,
        tags: ['Borrows'],
        description: 'Return a borrowed book',
      },
    },
    async (request, reply) => {
      const returnedBorrow = await returnBorrowUseCase.execute({
        bookId: request.body.bookId,
        readerId: request.body.readerId,
      })
      reply.status(200).send(returnedBorrow)
    },
  )

  app.get(
    '/borrows',
    {
      schema: {
        ...listBorrowsSchema,
        tags: ['Borrows'],
        description: 'List borrows with optional filters',
      },
    },
    async (request, reply) => {
      const borrows = await listBorrowsUseCase.execute({
        bookId: request.query.bookId,
        readerId: request.query.readerId,
      })
      reply.status(200).send(borrows)
    },
  )
}
