import { FastifyInstance } from 'fastify'
import { healthCheckRouter } from './health-check.router'
import { usersRouter } from './users.router'
import { authRouter } from './auth.route'
import { auctionRoute } from './auction.route'
import { categoryRouter } from './category.route'

export const registerRouter = async (app: FastifyInstance) => {
  app.register(healthCheckRouter)
  app.register(usersRouter)
  app.register(authRouter)
  app.register(auctionRoute)
  app.register(categoryRouter)
}
