import { PrismaService } from 'src/shared/prisma/prisma.service'
import { RecoverPasswordToken } from '../domain/entities'
import { IRecoverPasswordTokenRepository } from '../domain/interfaces'
import { Injectable } from '@nestjs/common'

@Injectable()
export class PrismaRecoverPasswordTokenRepository
  implements IRecoverPasswordTokenRepository
{
  constructor(private readonly prismaService: PrismaService) {}

  async save(token: RecoverPasswordToken): Promise<void> {
    await this.prismaService.recoverPasswordToken.create({
      data: {
        id: token.id,
        token: `${token.token}`,
        expiresAt: token.expiresAt,
        userId: token.userId,
      },
    })
  }

  async findByToken(tokenString: string): Promise<RecoverPasswordToken | null> {
    const foundedToken = await this.prismaService.recoverPasswordToken.findFirst(
      {
        where: { token: tokenString },
      }
    )

    if (!foundedToken) {
      return null
    }

    return RecoverPasswordToken.fromPersistence({
      id: foundedToken.id,
      token: Number(foundedToken.token),
      userId: foundedToken.userId,
      expiresAt: new Date(foundedToken.expiresAt),
    })
  }
}
