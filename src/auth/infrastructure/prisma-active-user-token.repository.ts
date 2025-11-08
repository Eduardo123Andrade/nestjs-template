import { PrismaService } from 'src/shared/prisma/prisma.service'
import { IActivationTokenRepository } from '../domain/interfaces'
import { ActiveUserToken } from '../domain/entities'
import { Injectable } from '@nestjs/common'

@Injectable()
export class PrismaActiveUserTokenRepository
  implements IActivationTokenRepository
{
  constructor(private readonly prismaService: PrismaService) {}

  async save(token: ActiveUserToken): Promise<void> {
    await this.prismaService.activeUserToken.create({
      data: {
        id: token.id,
        token: `${token.token}`,
        userId: token.userId,
        expiresAt: token.expiresAt,
      },
    })
  }

  async findByToken(tokenString: string): Promise<ActiveUserToken | null> {
    const foundedToken = await this.prismaService.activeUserToken.findFirst({
      where: { token: tokenString },
    })

    if (!foundedToken) {
      return null
    }

    return ActiveUserToken.fromPersistence({
      id: foundedToken.id,
      token: Number(foundedToken.token),
      userId: foundedToken.userId,
      expiresAt: new Date(foundedToken.expiresAt),
    })
  }
}
