import { AuctionDTO, CategoryDTO, CreateAuctionDTO, UpdateAuctionDTO } from '@/interfaces'
import prisma from '@/lib/prisma'
import { AuctionStatus } from '@/utils'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library'
import { NotFoundException } from '@/exceptions'

const getActiveCategories = async (): Promise<CategoryDTO[]> => {
  const categories = await prisma.category.findMany({
    where: {
      isActive: true,
    },
    include: {
      Subcategory: {
        where: {
          isActive: true,
        },
      },
    },
  })

  return categories
}

export const CategoryRepository = {
  getActiveCategories,
}
