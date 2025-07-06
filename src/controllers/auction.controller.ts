import { HttpStatusCode } from '@/utils'
import { FastifyReply, FastifyRequest } from 'fastify'

const create = async (request: FastifyRequest, reply: FastifyReply) => {
  return reply.status(HttpStatusCode.OK).send()
}

export const AuctionController = {
  create,
}
