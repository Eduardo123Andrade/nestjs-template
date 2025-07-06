import { AuctionDTO, CreateAuctionDTO } from '@/interfaces'
import prisma from '@/lib/prisma'
import { AuctionStatus } from '@/utils'
import { AuctionStatusRepository } from './auction-status.repository'

const create = async (createData: CreateAuctionDTO, userId: string) => {
  const status = await AuctionStatusRepository.getStatusByDescription(AuctionStatus.ACTIVE)

  const auctionDataToSave = {
    ...createData,
    statusId: status.id,
    userId,
  }

  const auction = await prisma.auction.create({
    data: auctionDataToSave,
  })

  return auction
}

export const AuctionRepository = {
  create,
}
