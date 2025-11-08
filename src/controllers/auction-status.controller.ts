import { AuctionStatusService } from '@/services'
import { HttpStatusCode } from '@/utils'
import { AuctionStatusView } from '@/view/auction'
import { FastifyReply, FastifyRequest } from 'fastify'

const getAll = async (_request: FastifyRequest, reply: FastifyReply) => {
  const statusList = await AuctionStatusService.getAllStatus()
  const translatedList = AuctionStatusView.translateAll(statusList)

  return reply.status(HttpStatusCode.OK).send({ statusList: translatedList })
}

export const AuctionStatusController = { getAll }
