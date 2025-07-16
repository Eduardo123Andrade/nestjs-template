import { AuctionController } from '@/controllers'
import { FastifyInstance } from 'fastify'

export const auctionRoute = async (app: FastifyInstance) => {
  app.post('/auction/create', AuctionController.create)
  app.patch('/auction/cancel', AuctionController.cancel)
  app.patch('/auction/edit', AuctionController.edit)
  app.patch('/auction/publish', AuctionController.publish)
  app.get('/auction/user-auctions', AuctionController.findAuctionByUserId)
}
