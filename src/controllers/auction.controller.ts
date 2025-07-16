import { AuctionDTO } from '@/interfaces'
import { AuctionService } from '@/services'
import { HttpStatusCode } from '@/utils'
import { validateChanceAuctionStatusSchemaBody, validateCreateAuctionSchemaBody, validateEditAuctionSchemaBody } from '@/validations'
import { AuctionView } from '@/view'
import { FastifyReply, FastifyRequest } from 'fastify'

const create = async (request: FastifyRequest, reply: FastifyReply): Promise<AuctionDTO> => {
  const data = validateCreateAuctionSchemaBody(request.body)
  const { sub: userId } = request.user
  const result = await AuctionService.create(data, userId)

  const cleanData = AuctionView.createAuctionView(result)

  return reply.status(HttpStatusCode.CREATED).send({
    message: 'Leilão criado com sucesso',
    data: cleanData,
  })
}

const cancel = async (request: FastifyRequest, reply: FastifyReply) => {
  const { auctionId } = validateChanceAuctionStatusSchemaBody(request.body)
  const { sub: userId } = request.user

  await AuctionService.cancelAuction(auctionId, userId)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Auction cancelled',
  })
}

const edit = async (request: FastifyRequest, reply: FastifyReply) => {
  const data = validateEditAuctionSchemaBody(request.body)
  const { sub: userId } = request.user
  const result = await AuctionService.edit(data, userId)

  const cleanData = AuctionView.createAuctionView(result)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Auction updated successfully',
    data: cleanData,
  })
}

const publish = async (request: FastifyRequest, reply: FastifyReply) => {
  const { auctionId } = validateChanceAuctionStatusSchemaBody(request.body)
  const { sub: userId } = request.user

  await AuctionService.publish(auctionId, userId)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Auction published',
  })
}

const findAuctionByUserId = async (request: FastifyRequest, reply: FastifyReply) => {
  const { sub: userId } = request.user

  const result = await AuctionService.findAuctionByUserId(userId)

  const cleanData = AuctionView.findAuctionByUserIdView(result)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Auctions found',
    data: cleanData,
  })
}

export const AuctionController = {
  create,
  cancel,
  edit,
  publish,
  findAuctionByUserId,
}
