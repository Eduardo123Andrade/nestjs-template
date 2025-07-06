import { AuctionService } from '@/services'
import { HttpStatusCode } from '@/utils'
import { validateCreateAuctionSchemaBody } from '@/validations'
import { FastifyReply, FastifyRequest } from 'fastify'

const create = async (request: FastifyRequest, reply: FastifyReply) => {
  const data = validateCreateAuctionSchemaBody(request.body)
  const { sub: userId } = request.user
  const result = await AuctionService.create(data, userId)

  return reply.status(HttpStatusCode.OK).send(result)
}

export const AuctionController = {
  create,
}
