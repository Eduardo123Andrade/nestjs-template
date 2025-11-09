import { PrismaService } from 'src/shared/prisma/prisma.service'
import { UpdatePasswordToken } from '../domain/entities'
import { IUpdatePasswordTokenRepository } from '../domain/interfaces'
import { Injectable } from '@nestjs/common'

@Injectable()
export class PrismaUpdatePasswordTokenRepository
  implements IUpdatePasswordTokenRepository
{
  constructor(private readonly prismaService: PrismaService) {}

  async save(token: UpdatePasswordToken): Promise<void> {
    await this.prismaService.updatePasswordToken.create({
      data: {
        id: token.id,
        token: `${token.token}`,
        expiresAt: token.expiresAt,
        userId: token.userId,
      },
    })
  }

  async findByToken(tokenString: string): Promise<UpdatePasswordToken | null> {
    const foundedToken = await this.prismaService.updatePasswordToken.findFirst(
      {
        where: { token: tokenString },
      }
    )

    if (!foundedToken) {
      return null
    }

    return UpdatePasswordToken.fromPersistence({
      id: foundedToken.id,
      token: Number(foundedToken.token),
      userId: foundedToken.userId,
      expiresAt: new Date(foundedToken.expiresAt),
    })
  }
}
