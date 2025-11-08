import { AuctionDTO, AuctionFilter, CreateAuctionDTO, UpdateAuctionDTO } from '@/interfaces'
import prisma from '@/lib/prisma'
import { AuctionStatus } from '@/utils'
import { AuctionStatusRepository } from './auction-status.repository'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library'
import { NotFoundException } from '@/exceptions'

const create = async (createData: CreateAuctionDTO, userId: string): Promise<AuctionDTO> => {
  const status = await AuctionStatusRepository.getStatusByDescription(AuctionStatus.CREATING)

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

  const _result: AuctionDTO = {
    ...auction,
    items: [],
  }

  return _result
}

const findAuctionById = async (auctionId: string, includeUser = false): Promise<AuctionDTO> => {
  const result = await prisma.auction.findFirst({
    where: {
      id: auctionId,
    },
    include: {
      status: true,
      items: {
        include: {
          category: {
            include: {
              subcategories: true,
            },
          },
          subcategory: true,
          images: {
            where: {
              isActive: true,
            },
          },
        },
      },
      user: includeUser,
    },
  })

  if (!result) throw new NotFoundException('Auction not found')

  const _result: AuctionDTO = {
    ...result,
  }

  return _result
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
  try {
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
        items: {
          include: {
            category: {
              include: {
                subcategories: true,
              },
            },
            subcategory: true,
          },
        },
      },
    })

    const _result: AuctionDTO = {
      ...auction,
    }

    return _result
  } catch (error) {
    if (error instanceof PrismaClientKnownRequestError) {
      if (error.code === 'P2025') throw new NotFoundException('Auction not found')
    }
    throw new Error(error)
  }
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
      items: {
        include: {
          category: {
            include: {
              subcategories: true,
            },
          },
          subcategory: true,
        },
      },
    },
  })

  const _result: AuctionDTO = {
    ...result,
  }

  return _result
}

const findAuctionByUserId = async (userId: string, auctionFilter?: AuctionFilter): Promise<AuctionDTO[]> => {
  const statusFilter = auctionFilter?.statusIds?.length ? { in: auctionFilter.statusIds } : undefined

  const result = await prisma.auction.findMany({
    where: {
      userId,
      statusId: statusFilter,
    },
    include: {
      status: true,
      items: {
        include: {
          images: true,
          category: {
            include: {
              subcategories: true,
            },
          },
          subcategory: true,
        },
      },
    },
  })

  return result
}

const getAuctionByItemId = async (itemId: string): Promise<AuctionDTO> => {
  const result = await prisma.auction.findFirst({
    where: {
      items: {
        some: {
          id: itemId,
        },
      },
    },
    include: {
      status: true,
      user: true,
      items: {
        include: {
          category: {
            include: {
              subcategories: true,
            },
          },
          subcategory: true,
        },
      },
    },
  })

  if (!result) throw new NotFoundException('Auction not found')

  const _result: AuctionDTO = {
    ...result,
  }

  return _result
}

const deleteAuction = async (auctionId: string): Promise<boolean> => {
  const result = await prisma.auction.delete({
    where: {
      id: auctionId,
    },
    include: {
      items: {
        include: {
          images: true,
        },
      },
    },
  })

  return !!result
}

const setStatusAsCreated = async (auctionId: string): Promise<boolean> => {
  const status = await AuctionStatusRepository.getStatusByDescription(AuctionStatus.CREATED)

  const result = await prisma.auction.update({
    where: { id: auctionId },
    data: {
      statusId: status.id,
    },
  })

  return !!result
}

export const AuctionRepository = {
  cancelAuction,
  create,
  edit,
  findAuctionById,
  publish,
  findAuctionByUserId,
  getAuctionByItemId,
  deleteAuction,
  setStatusAsCreated,
}
