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

export const CategoryRepository = {
  getActiveCategories,
}
