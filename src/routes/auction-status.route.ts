import { AuctionStatusController } from '@/controllers'
import { FastifyInstance } from 'fastify'

export const auctionStatusRoute = async (app: FastifyInstance) => {
  app.get('/list-all', AuctionStatusController.getAll)
}
