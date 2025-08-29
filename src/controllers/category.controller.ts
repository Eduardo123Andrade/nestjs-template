import { CategoryService } from '@/services'
import { HttpStatusCode } from '@/utils'
import { CategoryView } from '@/view'
import { FastifyReply, FastifyRequest } from 'fastify'

const getActiveCategories = async (_request: FastifyRequest, reply: FastifyReply) => {
  const _categories = await CategoryService.getActiveCategories()

  const categories = CategoryView.categoriesView(_categories)

  return reply.status(HttpStatusCode.OK).send({ categories })
}

export const CategoryController = {
  getActiveCategories,
}
