import { AuctionController } from '@/controllers'
import { FastifyInstance } from 'fastify'

export const auctionRoute = async (app: FastifyInstance) => {
  app.post('/create', AuctionController.create)
  app.patch('/cancel', AuctionController.cancel)
  app.patch('/edit', AuctionController.edit)
  app.patch('/publish', AuctionController.publish)
  app.get('/user-auctions', AuctionController.findAuctionByUserId)
  app.post('/add-item', AuctionController.addAuctionItem)
  app.patch('/un-active-item', AuctionController.unActiveItem)
  app.put('/update-auction-item', AuctionController.updateItem)
  app.patch('/update-auction-item-order', AuctionController.updateItemOrder)

  app.get('/:auctionId', AuctionController.getAuctionById)
  app.get('/get-items/:auctionId', AuctionController.getItemsByAuctionId)

  app.delete('/:auctionId', AuctionController.deleteAuction)
  app.patch('/set-as-created', AuctionController.setStatusAsCreated)
}
