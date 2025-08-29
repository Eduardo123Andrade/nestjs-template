import { CATEGORIES } from '@/utils'
import { Prisma, PrismaClient } from '@prisma/client'
import { DefaultArgs } from '@prisma/client/runtime/library'

export const categorySeed = async (prisma: PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>) => {
  const categories = Object.values(CATEGORIES)

  for (const category of categories) {
    await prisma.category.upsert({
      where: { category },
      update: {},
      create: {
        category,
      },
    })
  }
}
