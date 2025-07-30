import { AuctionDTO, AuctionItemDTO, CategoryDTO, CreateAuctionItem, SubcategoryDTO } from '@/interfaces'
import { AuctionRepository } from './auction.repository'
import prisma from '@/lib/prisma'
import { CategoryRepository } from '../category'
import { NotFoundException } from '@/exceptions'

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

export const AuctionItemRepository = {
  create,
}
