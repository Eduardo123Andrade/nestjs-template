import { Inject, Injectable } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import {
  AUTH_REPOSITORY_TOKEN,
  type IRecoverPasswordTokenService,
  RECOVER_PASSWORD_TOKEN_SERVICE,
  type IAuthRepository,
} from 'src/auth/domain/interfaces'
import { EmailVo } from 'src/auth/domain/value-objects'
import { RequestRecoverPasswordTokenDTO } from 'src/auth/presentation/dtos'
import { EventName, RecoverPasswordTokenEvent } from 'src/shared/contracts'

@Injectable()
export class RequestRecoverPasswordTokenUseCase {
  constructor(
    @Inject(AUTH_REPOSITORY_TOKEN)
    private readonly userRepository: IAuthRepository,
    @Inject(RECOVER_PASSWORD_TOKEN_SERVICE)
    private readonly recoverPasswordTokenService: IRecoverPasswordTokenService,

    private readonly eventEmitter: EventEmitter2
  ) {}

  async execute(
    requestRecoverPasswordTokenDTO: RequestRecoverPasswordTokenDTO
  ): Promise<void> {
    const emailVo = EmailVo.create(requestRecoverPasswordTokenDTO.email)

    const user = await this.userRepository.findUserByEmail(emailVo.value)

    const token = await this.recoverPasswordTokenService.create(user.id)

    const payload = new RecoverPasswordTokenEvent(
      user.email.value,
      user.name,
      `${token.token}`
    )

    this.eventEmitter.emit(EventName.RECOVER_PASSWORD_TOKEN, payload)
  }
}
