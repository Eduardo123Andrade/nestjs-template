import { User } from 'src/auth/domain/entities'
import { UserStatusEnum } from 'src/auth/utilities'
import { PrismaService } from 'src/shared/prisma/prisma.service'

export const activeUserOnDb = async (
  user: User,
  prismaService: PrismaService
) => {
  const status = await prismaService.userStatus.findFirst({
    where: { description: UserStatusEnum.ACTIVE },
  })

  if (!status) throw new Error('Status not found')

  const result = await prismaService.user.findFirst({
    where: { id: user.id },
  })

  if (!result) throw new Error('User not found')

  await prismaService.user.update({
    where: { id: user.id },
    data: { userStatusId: status.id },
  })

  user.activeUser()

  return user
}
