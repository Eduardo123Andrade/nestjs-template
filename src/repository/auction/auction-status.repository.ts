import { NotFoundException } from '@/exceptions'
import { AuctionStatusDTO } from '@/interfaces'
import prisma from '@/lib/prisma'
import { AuctionStatus } from '@/types'

const getStatusByDescription = async (description: AuctionStatus): Promise<AuctionStatusDTO> => {
  const status = await prisma.auctionStatus.findFirst({
    where: { description },
  })

  if (!status) throw new NotFoundException('Status not found ')

  return status
}

const getAllActiveStatus = async (): Promise<AuctionStatusDTO[]> => {
  const statusList = await prisma.auctionStatus.findMany({
    select: {
      id: true,
      description: true,
    },
  })

  return statusList
}

export const AuctionStatusRepository = {
  getStatusByDescription,
  getAllActiveStatus,
}
