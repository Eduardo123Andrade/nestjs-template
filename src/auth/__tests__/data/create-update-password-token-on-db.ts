/* eslint-disable no-extra-boolean-cast */
import { UpdatePasswordToken, User } from 'src/auth/domain/entities'
import { PrismaService } from 'src/shared/prisma/prisma.service'

const generateExpireAt = (timeInSeconds: number) => {
  const date = new Date()
  date.setSeconds(date.getSeconds() + timeInSeconds)
  return date
}

export const createUpdatePasswordTokenOnDb = async (
  user: User,
  prismaService: PrismaService,
  expireTimeInSeconds?: number
) => {
  const token = UpdatePasswordToken.create(user.id)

  const expiresAt = !!expireTimeInSeconds
    ? generateExpireAt(expireTimeInSeconds)
    : token.expiresAt

  await prismaService.updatePasswordToken.create({
    data: {
      expiresAt: expiresAt,
      token: `${token.token}`,
      userId: token.userId,
    },
  })

  return token
}
