import { CategoryController } from '@/controllers'
import { FastifyInstance } from 'fastify'

export const categoryRouter = async (app: FastifyInstance) => {
  app.get('/category/active-categories', CategoryController.getActiveCategories)
}
