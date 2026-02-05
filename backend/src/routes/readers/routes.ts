import { addReaderUseCase, listReadersUseCase } from '../../container'
import type { FastifyTypedInstance } from '../../types'
import { addReaderSchema, listReadersSchema } from './schemas'

export async function readersRoutes(app: FastifyTypedInstance) {
  app.post(
    '/readers',
    {
      schema: {
        ...addReaderSchema,
        tags: ['Readers'],
        description: 'Add a new reader to the collection',
      },
    },
    async (request, reply) => {
      const addedReader = await addReaderUseCase.execute(request.body)
      reply.status(201).send(addedReader)
    },
  )

  app.get(
    '/readers',
    {
      schema: {
        ...listReadersSchema,
        tags: ['Readers'],
        description: 'Retrieve a list of readers with optional filters',
      },
    },
    async (request, reply) => {
      const readers = await listReadersUseCase.execute(request.query)
      reply.status(200).send(readers)
    },
  )
}
