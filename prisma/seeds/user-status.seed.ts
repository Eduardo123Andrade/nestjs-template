import { Prisma, PrismaClient } from '@prisma/client'
import { DefaultArgs } from '@prisma/client/runtime/library'
import { UserStatusEnum } from 'src/auth/utilities'

export const userStatusSeed = async (
  prisma: PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>
) => {
  await prisma.userStatus.upsert({
    where: {
      description: UserStatusEnum.ACTIVE,
    },
    update: {},
    create: {
      id: '0199abef-cdee-7895-b9d6-861d6c5afe11',
      description: UserStatusEnum.ACTIVE,
      isActive: true,
    },
  })

  await prisma.userStatus.upsert({
    where: {
      description: UserStatusEnum.INACTIVE,
    },
    update: {},
    create: {
      id: '0199abef-cdee-7927-88ca-ab9fdee26d4a',
      description: UserStatusEnum.INACTIVE,
      isActive: true,
    },
  })
}
