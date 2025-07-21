import { SubcategoryService } from '@/services'
import { HttpStatusCode } from '@/utils'
import { SubcategoryView } from '@/view'
import { FastifyReply, FastifyRequest } from 'fastify'

const getActiveSubcategories = async (_request: FastifyRequest, reply: FastifyReply) => {
  const _subcategories = await SubcategoryService.getActiveSubcategories()

  const subcategories = SubcategoryView.subcategoriesView(_subcategories)

  return reply.status(HttpStatusCode.OK).send({ subcategories })
}

export const SubcategoryController = {
  getActiveSubcategories,
}
