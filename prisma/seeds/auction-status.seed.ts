import { AuctionStatus } from '@/utils'
import { Prisma, PrismaClient } from '@prisma/client'
import { DefaultArgs } from '@prisma/client/runtime/library'

export const auctionStatusSeed = async (prisma: PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>) => {
  const auctionStatus = Object.values(AuctionStatus)

  for (const status of auctionStatus) {
    await prisma.auctionStatus.upsert({
      where: { description: status },
      update: {},
      create: {
        description: status,
      },
    })
  }
}
