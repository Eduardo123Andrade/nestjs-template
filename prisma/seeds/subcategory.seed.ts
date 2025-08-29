import { SUBCATEGORIES } from '@/utils/constants/subcategories'
import { Prisma, PrismaClient } from '@prisma/client'
import { DefaultArgs } from '@prisma/client/runtime/library'

export const subcategorySeed = async (prisma: PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>) => {
  const allSubcategories = Object.values(SUBCATEGORIES)

  const categories = await prisma.category.findMany()
  const categoryMap = new Map(categories.map(c => [c.category, c.id]))
  for (const { category, subcategories } of allSubcategories) {
    const categoryId = categoryMap.get(category)
    if (categoryId) {
      Object.entries(subcategories).forEach(async ([_, subcategory]) => {
        await prisma.subcategory.upsert({
          where: { subcategory },
          update: {},
          create: {
            subcategory,
            categoryId
          },
        })
      });
    }
  }
}
