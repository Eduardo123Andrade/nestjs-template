import { NotFoundException } from '@/exceptions'
import { CategoryDTO } from '@/interfaces'
import prisma from '@/lib/prisma'

const getActiveCategories = async (): Promise<CategoryDTO[]> => {
  const categories = await prisma.category.findMany({
    where: {
      isActive: true,
    },
    include: {
      subcategories: {
        where: {
          isActive: true,
        },
      },
    },
  })

  return categories
}

const getCategoryById = async (id: string): Promise<CategoryDTO> => {
  const category = await prisma.category.findFirst({
    where: {
      id,
    },
    include: {
      subcategories: true,
    },
  })

  if (!category) throw new NotFoundException('Category not found')

  return category
}

export const CategoryRepository = {
  getActiveCategories,
  getCategoryById,
}
