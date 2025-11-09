import { Inject, Injectable } from '@nestjs/common'
import { ActiveUserToken } from 'src/auth/domain/entities'
import {
  ACTIVATION_TOKEN_REPOSITORY_TOKEN,
  type IActivationTokenRepository,
  type IActiveUserTokenService,
} from 'src/auth/domain/interfaces'
import { ActiveUserTokenNotFound } from 'src/auth/errors'

@Injectable()
export class ActiveUserTokenService implements IActiveUserTokenService {
  constructor(
    @Inject(ACTIVATION_TOKEN_REPOSITORY_TOKEN)
    private readonly activeUserTokenRepository: IActivationTokenRepository
  ) {}

  async create(userId: string): Promise<ActiveUserToken> {
    const token = ActiveUserToken.create(userId)
    await this.activeUserTokenRepository.save(token)
    return token
  }

  async find(token: string): Promise<ActiveUserToken> {
    const foundToken = await this.activeUserTokenRepository.findByToken(token)
    if (!foundToken) {
      throw new ActiveUserTokenNotFound()
    }

    return foundToken
  }
}
