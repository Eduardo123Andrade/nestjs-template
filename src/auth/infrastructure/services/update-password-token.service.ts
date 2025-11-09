import { Inject, Injectable } from '@nestjs/common'
import { UpdatePasswordToken } from 'src/auth/domain/entities'
import {
  type IUpdatePasswordTokenRepository,
  type IUpdatePasswordTokenService,
  UPDATE_PASSWORD_TOKEN_REPOSITORY_TOKEN,
} from 'src/auth/domain/interfaces'
import {
  ExpiredToken,
  InvalidCredential,
  UpdatePasswordTokenNotFound,
} from 'src/auth/errors'

@Injectable()
export class UpdatePasswordTokenService implements IUpdatePasswordTokenService {
  constructor(
    @Inject(UPDATE_PASSWORD_TOKEN_REPOSITORY_TOKEN)
    private readonly updatePasswordTokenRepository: IUpdatePasswordTokenRepository
  ) {}

  async create(userId: string): Promise<UpdatePasswordToken> {
    const token = UpdatePasswordToken.create(userId)
    await this.updatePasswordTokenRepository.save(token)
    return token
  }

  async find(token: string): Promise<UpdatePasswordToken> {
    const foundToken =
      await this.updatePasswordTokenRepository.findByToken(token)

    if (!foundToken) {
      throw new UpdatePasswordTokenNotFound()
    }

    return foundToken
  }

  async validateToken(
    userId: string,
    token: string
  ): Promise<UpdatePasswordToken> {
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
