import { CategoryController } from '@/controllers'
import { FastifyInstance } from 'fastify'

export const categoryRouter = async (app: FastifyInstance) => {
  app.get('/active-categories', CategoryController.getActiveCategories)
}
