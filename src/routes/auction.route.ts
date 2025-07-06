import { AuctionController } from '@/controllers'
import { FastifyInstance } from 'fastify'

export const auctionRoute = async (app: FastifyInstance) => {
  app.post('/auction/create', AuctionController.create)
}
