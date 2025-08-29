import { SubcategoryController } from '@/controllers'
import { FastifyInstance } from 'fastify'

export const subcategoryRouter = async (app: FastifyInstance) => {
  app.get('/active-subcategories', SubcategoryController.getActiveSubcategories)
}
