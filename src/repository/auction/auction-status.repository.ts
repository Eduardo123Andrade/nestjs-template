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

export const AuctionStatusRepository = {
  getStatusByDescription,
}
