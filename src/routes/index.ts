import { FastifyInstance } from 'fastify'
import { auctionRoute } from './auction.route'
import { authRouter } from './auth.route'
import { categoryRouter } from './category.route'
import { healthCheckRouter } from './health-check.route'
import { subcategoryRouter } from './subcategory.route'
import { usersRouter } from './users.route'
import { auctionStatusRoute } from './auction-status.route'

export const registerRouter = (app: FastifyInstance) => {
  app.register(healthCheckRouter)
  app.register(usersRouter, { prefix: '/users' })
  app.register(authRouter, { prefix: '/auth' })
  app.register(auctionRoute, { prefix: '/auction' })
  app.register(categoryRouter, { prefix: '/category' })
  app.register(subcategoryRouter, { prefix: '/subcategory' })
  app.register(auctionStatusRoute, { prefix: '/auction-status' })
}
