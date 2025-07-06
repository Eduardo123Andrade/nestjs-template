import { AuctionDTO } from '@/interfaces'
import { AuctionService } from '@/services'
import { HttpStatusCode } from '@/utils'
import { validateCreateAuctionSchemaBody } from '@/validations'
import { AuctionView } from '@/view'
import { FastifyReply, FastifyRequest } from 'fastify'

const create = async (request: FastifyRequest, reply: FastifyReply): Promise<AuctionDTO> => {
  const data = validateCreateAuctionSchemaBody(request.body)
  const { sub: userId } = request.user
  const result = await AuctionService.create(data, userId)

  const cleanData = AuctionView.createAuctionView(result)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Leilão criado com sucesso',
    data: cleanData,
  })
}

export const AuctionController = {
  create,
}
