import { type Channel, connect } from 'amqplib'

export class QueueService {
  private channel!: Channel

  async start() {
    if (!this.channel) {
      const connection = await connect(
        'amqp://admin:admin@library-rabbitmq:5672',
      )
      this.channel = await connection.createChannel()
      await this.channel.assertQueue('notifications')
    }
  }

  async sendMessage(input: { queue: string; message: string }) {
    this.channel.sendToQueue(input.queue, Buffer.from(input.message))
  }

  // biome-ignore lint/suspicious/noExplicitAny: callback pode conter qualquer input
  async consume(input: { queue: string; callback: (input: any) => void }) {
    this.channel.consume(input.queue, (msg) => {
      if (msg !== null) {
        const content = msg.content.toString()
        input.callback(JSON.parse(content))
        this.channel.ack(msg)
      }
    })
  }
}
