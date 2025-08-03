import { AuctionDTO } from '@/interfaces'
import { AuctionItemService, AuctionService } from '@/services'
import { formatRawData, HttpStatusCode } from '@/utils'
import {
  validateAddAuctionItemSchemaBody,
  validateChanceAuctionStatusSchemaBody,
  validateCreateAuctionSchemaBody,
  validateEditAuctionSchemaBody,
  validateUnActiveAuctionSchemaBody,
  validateUpdateAuctionItemOrderSchemaBody,
  validateUpdateAuctionItemSchemaBody,
} from '@/validations'
import { AuctionView } from '@/view'
import { AuctionItemView } from '@/view/auction'
import { FastifyReply, FastifyRequest } from 'fastify'
import fs from 'fs'
import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pipeline } from 'node:stream/promises'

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

const addAuctionItem = async (request: FastifyRequest, reply: FastifyReply) => {
  // const formDataRaw =
  const formData = request.body ? request.body : formatRawData(await request.formData())

  const data = validateAddAuctionItemSchemaBody(formData)
  const user = request.user
  user.sub

  const _files = request.files()

  // for await (const _file of _files) {
  //   console.log(_file.filename)

  //   if (_file) {
  //     const directory = resolve(__dirname, '..', '..', 'uploads')
  //     if (!fs.existsSync(directory)) fs.mkdirSync(directory, { recursive: true })

  //     const fileName = `${Date.now()}-${_file.filename}`
  //     console.log(fileName)
  //     // await pipeline(_file?.file, fs.createWriteStream(resolve(directory, fileName)))
  //   }
  // await pipeline(part.file, fs.createWriteStream(part.filename))
  // }

  // Logic to single file
  // if (_file) {
  //   const directory = resolve(__dirname, '..', '..', 'uploads')
  //   if (!fs.existsSync(directory)) fs.mkdirSync(directory, { recursive: true })

  //   const fileName = `${Date.now()}-${_file.filename}`
  //   await pipeline(_file?.file, fs.createWriteStream(resolve(directory, fileName)))
  // }

  // True logic, uncommit after
  // const result = await AuctionItemService.create(data, user.sub)

  // const cleanData = AuctionItemView.addAuctionItem(result, data.auctionId)

  return reply.status(HttpStatusCode.CREATED).send({
    message: 'Auction item added',
    // result: cleanData,
    data: {},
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
  const data = validateUpdateAuctionItemSchemaBody(request.body)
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

  console.log({ auctionId })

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
}
