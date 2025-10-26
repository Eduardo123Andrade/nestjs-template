import { AuctionDTO } from '@/interfaces'
import { AuctionItemService, AuctionService } from '@/services'
import { auctionFilterTransform, formatMultipartIntoData, HttpStatusCode } from '@/utils'
import {
  validateAddAuctionItemSchemaBody,
  validateChanceAuctionStatusSchemaBody,
  validateCreateAuctionSchemaBody,
  validateEditAuctionSchemaBody,
  validateSetStatusAsCreatedAuctionSchemaBody,
  validateUnActiveAuctionSchemaBody,
  validateUpdateAuctionItemOrderSchemaBody,
  validateUpdateAuctionItemSchemaBody,
} from '@/validations'
import { AuctionView } from '@/view'
import { AuctionItemView } from '@/view/auction'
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

  const filters = auctionFilterTransform(request.query)

  const result = await AuctionService.findAuctionByUserId(userId, filters)

  const cleanData = AuctionView.findAuctionByUserIdView(result)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Auctions found',
    data: cleanData,
  })
}

const addAuctionItem = async (request: FastifyRequest, reply: FastifyReply) => {
  const { sub: userId } = request.user
  const { formData, images } = formatMultipartIntoData(request.body)

  const validatedData = validateAddAuctionItemSchemaBody({ ...formData, images })

  const result = await AuctionItemService.create(validatedData, userId)
  const cleanData = AuctionItemView.addAuctionItem(result, validatedData.auctionId)

  return reply.status(HttpStatusCode.CREATED).send({
    message: 'Auction item added',
    data: cleanData,
  })
}

const unActiveItem = async (request: FastifyRequest, reply: FastifyReply) => {
  const { auctionItemId, auctionId } = validateUnActiveAuctionSchemaBody(request.body)
  const { sub: userId } = request.user

  await AuctionItemService.unActiveItem(auctionItemId, auctionId, userId)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Auction item unactive',
  })
}

const updateItem = async (request: FastifyRequest, reply: FastifyReply) => {
  const { formData, images } = formatMultipartIntoData(request.body)

  const data = validateUpdateAuctionItemSchemaBody({ ...formData, images })
  const { sub: userId } = request.user

  const result = await AuctionItemService.update(data, userId)

  const cleanData = AuctionItemView.updateAuctionItem(result, data.auctionId)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Auction item updated',
    data: cleanData,
  })
}

const updateItemOrder = async (request: FastifyRequest, reply: FastifyReply) => {
  const { sub: userId } = request.user
  const data = validateUpdateAuctionItemOrderSchemaBody(request.body)

  const auction = await AuctionItemService.updateItemsOrder(data, userId)

  const cleanData = AuctionView.createAuctionView(auction)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Auction item updated',
    data: cleanData,
  })
}

const getAuctionById = async (request: FastifyRequest, reply: FastifyReply) => {
  // TODO - validar param router
  const { auctionId } = request.params as { auctionId: string }

  const result = await AuctionService.findById(auctionId)

  const cleanData = AuctionView.createAuctionView(result)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Auction found',
    data: cleanData,
  })
}

const getItemsByAuctionId = async (request: FastifyRequest, reply: FastifyReply) => {
  const { sub: userId } = request.user
  const { auctionId } = request.params as { auctionId: string }

  const result = await AuctionService.getItemByAuctionId(auctionId, userId)

  const cleanData = AuctionItemView.getItemsByAuctionId(result, auctionId)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Auction items found',
    data: cleanData,
  })
}

const deleteAuction = async (request: FastifyRequest, reply: FastifyReply) => {
  const { sub: userId } = request.user
  const { auctionId } = request.params as { auctionId: string }

  const deleted = await AuctionService.deleteAuction(auctionId, userId)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Auction deleted',
    data: { deleted },
  })
}

const setStatusAsCreated = async (request: FastifyRequest, reply: FastifyReply) => {
  const { sub: userId } = request.user
  const { auctionId } = validateSetStatusAsCreatedAuctionSchemaBody(request.body)

  const updated = await AuctionService.setStatusAsCreated(auctionId, userId)

  return reply.status(HttpStatusCode.OK).send({
    message: 'Auction deleted',
    data: { updated },
  })
}

export const AuctionController = {
  create,
  cancel,
  edit,
  publish,
  findAuctionByUserId,
  addAuctionItem,
  unActiveItem,
  updateItem,
  updateItemOrder,
  getAuctionById,
  getItemsByAuctionId,
  deleteAuction,
  setStatusAsCreated,
}
