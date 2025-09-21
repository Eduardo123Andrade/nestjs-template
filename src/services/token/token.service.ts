/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access*/
// TODO - verificar essas chamadas de eslint em codigo de terceiro

import prisma from '@/lib/prisma'
import { TokenRepository, UserRepository } from '@/repository'
import { generateRandomNumber } from '@/utils'

const generateRecoverPasswordToken = async (userId: string): Promise<string> => {
  const user = await UserRepository.findById(userId)

  const token = generateRandomNumber(6)

  const parseToken = `${token}`.padStart(6, '0')

  await prisma.recoverPasswordToken.create({
    data: {
      token: parseToken,
      userId: user.id,
      createdAt: new Date(),
      isValid: true,
      updatedAt: new Date(),
    },
  })

  return parseToken
}

const validateRecoverPasswordToken = async (token: string, userId: string) => {
  return await TokenRepository.validateRecoverPasswordToken(token, userId)
}

export const TokenService = { generateRecoverPasswordToken, validateRecoverPasswordToken }
