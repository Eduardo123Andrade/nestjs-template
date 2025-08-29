import { SubcategoryDTO } from '@/interfaces'
import prisma from '@/lib/prisma'

const getActiveSubcategories = async (): Promise<SubcategoryDTO[]> => {
  const subcategories = await prisma.subcategory.findMany({
    where: {
      isActive: true,
    },
  })

  return subcategories
}

export const SubcategoryRepository = {
  getActiveSubcategories,
}
