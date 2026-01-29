import { fastifyCors } from '@fastify/cors'
import { fastifySwagger } from '@fastify/swagger'
import ScalarApiReference from '@scalar/fastify-api-reference'
import { connect } from 'amqplib'
import { fastify } from 'fastify'
import fastifyCron from 'fastify-cron'
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod'
import {
  getTodayReturnsBorrw,
  sendBorrowNotificationUseCase,
} from './container'
import { routes } from './routes'

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(fastifyCors, {
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  credentials: true,
})

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Library API',
      description: 'API documentation for the Library service',
      version: '1.0.0',
    },
  },
  transform: jsonSchemaTransform,
})

app.register(ScalarApiReference, {
  routePrefix: '/docs',
})

Object.values(routes).map((route) => app.register(route))

app.register(fastifyCron, {
  jobs: [
    {
      cronTime: '0 12 * * *',
      onTick: async () => {
        await getTodayReturnsBorrw.execute()
      },
    },
  ],
})

// TODO: melhorar rabbitmq
async function startQueues() {
  const connection = await connect('amqp://library-rabbitmq')
  const channel = await connection.createChannel()
  await channel.assertQueue('notifications')

  channel.consume('notifications', (msg) => {
    if (msg !== null) {
      const content = msg.content.toString()
      sendBorrowNotificationUseCase.execute(JSON.parse(content))
    }
  })
}

startQueues()

app.listen({ port: Number(process.env.PORT), host: '0.0.0.0' }).then(() => {
  app.cron.startAllJobs()
  console.log(`HTTP server running on port ${process.env.PORT}`)
  console.log(`Docs available on /docs`)
})
