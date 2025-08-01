import { NotFoundException } from '@/exceptions'
import { AuctionItemDTO, CreateAuctionItem } from '@/interfaces'
import prisma from '@/lib/prisma'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library'

const create = async (auctionItem: CreateAuctionItem, position: number): Promise<AuctionItemDTO> => {
  const data = {
    ...auctionItem,
    position: position,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  const result = await prisma.item.create({
    data,
    include: {
      category: {
        include: {
          subcategories: true,
        },
      },
      subcategory: true,
    },
  })

  return result
}

const getItemById = async (itemId: string): Promise<AuctionItemDTO> => {
  const result = await prisma.item.findUnique({
    where: { id: itemId },
    include: {
      auction: {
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
      },
      category: {
        include: {
          subcategories: true,
        },
      },
      subcategory: true,
    },
  })

  if (!result) {
    throw new NotFoundException('Not found auction for this item')
  }

  return result
}

const unActive = async (itemId: string) => {
  try {
    const result = await prisma.item.update({
      where: { id: itemId },
      data: {
        isActive: false,
        updatedAt: new Date(),
      },
    })
    return !!result
  } catch (error) {
    if (error instanceof PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        throw new NotFoundException('Item not found')
      }
    }
  }
}

export const AuctionItemRepository = {
  create,
  getItemById,
  unActive,
}
