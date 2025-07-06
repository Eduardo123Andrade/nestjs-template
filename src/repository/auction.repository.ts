import { AuctionDTO, CreateAuctionDTO, UpdateAuctionDTO } from '@/interfaces'
import prisma from '@/lib/prisma'
import { AuctionStatus } from '@/utils'
import { AuctionStatusRepository } from './auction-status.repository'

const create = async (createData: CreateAuctionDTO, userId: string): Promise<AuctionDTO> => {
  const status = await AuctionStatusRepository.getStatusByDescription(AuctionStatus.ACTIVE)

  const auctionDataToSave = {
    ...createData,
    statusId: status.id,
    userId,
  }

  const auction = await prisma.auction.create({
    data: auctionDataToSave,
    include: {
      status: true,
    },
  })

  return auction
}

const findAuctionById = async (auctionId: string, includeUser = false): Promise<AuctionDTO | null> => {
  const result = await prisma.auction.findFirst({
    where: {
      id: auctionId,
    },
    include: {
      status: true,
      user: includeUser,
    },
  })

  return result
}

const cancelAuction = async (auctionId: string): Promise<boolean> => {
  const status = await AuctionStatusRepository.getStatusByDescription(AuctionStatus.CANCELLED)

  const result = await prisma.auction.update({
    where: {
      id: auctionId,
    },
    data: {
      statusId: status.id,
    },
  })

  return !!result
}

const edit = async (data: UpdateAuctionDTO): Promise<AuctionDTO> => {
  const auction = await prisma.auction.update({
    where: {
      id: data.auctionId,
    },
    data: {
      title: data.title,
      description: data.description,
    },
    include: {
      status: true,
    },
  })

  return auction
}

const publish = async (auctionId: string): Promise<AuctionDTO> => {
  const status = await AuctionStatusRepository.getStatusByDescription(AuctionStatus.PUBLISHED)

  const result = await prisma.auction.update({
    where: {
      id: auctionId,
    },
    data: {
      statusId: status.id,
      releaseDate: new Date(),
    },
    include: {
      status: true,
    },
  })

  return result
}

export const AuctionRepository = {
  cancelAuction,
  create,
  edit,
  findAuctionById,
  publish,
}
