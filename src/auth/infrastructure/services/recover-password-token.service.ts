import { Inject, Injectable } from '@nestjs/common'
import { RecoverPasswordToken } from 'src/auth/domain/entities'
import {
  type IRecoverPasswordTokenRepository,
  type IRecoverPasswordTokenService,
  RECOVER_PASSWORD_TOKEN_REPOSITORY_TOKEN,
} from 'src/auth/domain/interfaces'
import {
  ExpiredToken,
  InvalidCredential,
  RecoverPasswordTokenNotFound,
} from 'src/auth/errors'

@Injectable()
export class RecoverPasswordTokenService implements IRecoverPasswordTokenService {
  constructor(
    @Inject(RECOVER_PASSWORD_TOKEN_REPOSITORY_TOKEN)
    private readonly recoverPasswordTokenRepository: IRecoverPasswordTokenRepository
  ) {}

  async create(userId: string): Promise<RecoverPasswordToken> {
    const token = RecoverPasswordToken.create(userId)
    await this.recoverPasswordTokenRepository.save(token)
    return token
  }

  async find(token: string): Promise<RecoverPasswordToken> {
    const foundToken =
      await this.recoverPasswordTokenRepository.findByToken(token)

    if (!foundToken) {
      throw new RecoverPasswordTokenNotFound()
    }

    return foundToken
  }

  async validateToken(
    userId: string,
    token: string
  ): Promise<RecoverPasswordToken> {
    const foundToken = await this.find(token)

    if (foundToken.expiresAt.getTime() < Date.now()) {
      throw new ExpiredToken()
    }

    if (foundToken.userId !== userId) {
      throw new InvalidCredential()
    }

    return foundToken
  }
}
