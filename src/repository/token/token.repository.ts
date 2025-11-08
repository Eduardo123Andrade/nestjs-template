/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access*/
// TODO - verificar essas chamadas de eslint em codigo de terceiro

import { BadRequestException, NotFoundException } from '@/exceptions'
import prisma from '@/lib/prisma'
import { UserRepository } from '@/repository'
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

const validateRecoverPasswordToken = async (token: string, userId: string): Promise<boolean> => {
  await UserRepository.findById(userId)

  const tokenResponse = await prisma.recoverPasswordToken.findFirst({
    where: {
      userId,
      token,
      isValid: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  if (!tokenResponse) throw new NotFoundException('Token not found')

  const currentTime = new Date()
  const tokenCreationTime = tokenResponse.createdAt
  const diffInMinutes = (currentTime.getTime() - tokenCreationTime.getTime()) / (1000 * 60)
  if (diffInMinutes > 15) {
    throw new BadRequestException('Expired token')
  }

  await prisma.recoverPasswordToken.updateMany({
    where: {
      userId,
      isValid: true,
    },
    data: {
      isValid: false,
      updatedAt: new Date(),
    },
  })

  return true
}

export const TokenRepository = { generateRecoverPasswordToken, validateRecoverPasswordToken }
