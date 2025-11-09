/* eslint-disable no-extra-boolean-cast */
import { RecoverPasswordToken, User } from 'src/auth/domain/entities'
import { PrismaService } from 'src/shared/prisma/prisma.service'

const generateExpireAt = (timeInSeconds: number) => {
  const date = new Date()
  date.setSeconds(date.getSeconds() + timeInSeconds)
  return date
}

export const createRecoverPasswordTokenOnDb = async (
  user: User,
  prismaService: PrismaService,
  expireTimeInSeconds?: number
) => {
  const token = RecoverPasswordToken.create(user.id)

  const expiresAt = !!expireTimeInSeconds
    ? generateExpireAt(expireTimeInSeconds)
    : token.expiresAt

  await prismaService.recoverPasswordToken.create({
    data: {
      expiresAt: expiresAt,
      token: `${token.token}`,
      userId: token.userId,
    },
  })

  return token
}
