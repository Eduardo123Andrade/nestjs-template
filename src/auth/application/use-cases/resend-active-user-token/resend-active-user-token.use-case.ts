import { Inject, Injectable } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import {
  ACTIVE_USER_TOKEN_SERVICE,
  AUTH_REPOSITORY_TOKEN,
  type IAuthRepository,
  type IActiveUserTokenService,
} from 'src/auth/domain/interfaces'
import { EmailVo } from 'src/auth/domain/value-objects'
import { EventName, UserCreatedEvent } from 'src/shared/contracts'

@Injectable()
export class ResendActiveUserTokenUseCase {
  constructor(
    @Inject(ACTIVE_USER_TOKEN_SERVICE)
    private readonly activeUserTokenService: IActiveUserTokenService,
    @Inject(AUTH_REPOSITORY_TOKEN)
    private readonly authUserRepository: IAuthRepository,

    private readonly eventEmitter: EventEmitter2
  ) {}

  async execute(email: string): Promise<void> {
    const emailVo = EmailVo.create(email)

    const user = await this.authUserRepository.findUserByEmail(emailVo.value)

    const token = await this.activeUserTokenService.create(user.id)

    const userCreatedEvent = new UserCreatedEvent(
      user.id,
      user.email.value,
      user.name,
      `${token.token}`
    )

    this.eventEmitter.emit(EventName.RESEND_ACTIVATION_TOKEN, userCreatedEvent)
  }
}
