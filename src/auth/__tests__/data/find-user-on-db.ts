import { User } from 'src/auth/domain/entities'
import { EmailVo, PasswordVo } from 'src/auth/domain/value-objects'
import { UserStatusEnum } from 'src/auth/utilities'
import { PrismaService } from 'src/shared/prisma/prisma.service'

export const findUserByIdOnDb = async (
  userId: string,
  prismaService: PrismaService
) => {
  const user = await prismaService.user.findFirst({
    where: { id: userId },
    include: {
      userStatus: true,
    },
  })

  if (!user) {
    throw new Error('User not found')
  }

  const foundedUser = User.fromPersisted({
    birthday: user.birthday,
    email: EmailVo.create(user.email),
    id: user.id,
    name: user.name,
    phone: user.phone,
    password: PasswordVo.fromHash(user.password),
    status: user.userStatus.description as UserStatusEnum,
    surname: user.surname,
  })

  return foundedUser
}
