import { Inject, Injectable } from '@nestjs/common'
import {
  ACTIVE_USER_TOKEN_SERVICE,
  AUTH_REPOSITORY_TOKEN,
  type IActiveUserTokenService,
  type IAuthRepository,
} from 'src/auth/domain/interfaces'
import { ActiveUserTokenNotFound } from 'src/auth/errors'

@Injectable()
export class ActiveUserUseCase {
  constructor(
    @Inject(ACTIVE_USER_TOKEN_SERVICE)
    private readonly activeUserTokenService: IActiveUserTokenService,
    @Inject(AUTH_REPOSITORY_TOKEN)
    private readonly authUserRepository: IAuthRepository
  ) {}

  async execute(userId: string, token: string): Promise<void> {
    const foundUser = await this.authUserRepository.findUserById(userId)
    const foundToken = await this.activeUserTokenService.find(token)

    if (foundToken.userId !== foundUser.id) {
      throw new ActiveUserTokenNotFound()
    }
    await this.authUserRepository.activateUser(foundUser.id)
  }
}
