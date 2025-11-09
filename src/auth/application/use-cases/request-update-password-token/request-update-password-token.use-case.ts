import { Inject, Injectable } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import {
  AUTH_REPOSITORY_TOKEN,
  type IUpdatePasswordTokenService,
  UPDATE_PASSWORD_TOKEN_SERVICE,
  type IAuthRepository,
} from 'src/auth/domain/interfaces'
import { EmailVo } from 'src/auth/domain/value-objects'
import { RequestUpdatePasswordTokenDTO } from 'src/auth/presentation/dtos'
import { EventName, UpdatePasswordTokenEvent } from 'src/shared/contracts'

@Injectable()
export class RequestUpdatePasswordTokenUseCase {
  constructor(
    @Inject(AUTH_REPOSITORY_TOKEN)
    private readonly userRepository: IAuthRepository,
    @Inject(UPDATE_PASSWORD_TOKEN_SERVICE)
    private readonly updatePasswordTokenService: IUpdatePasswordTokenService,

    private readonly eventEmitter: EventEmitter2
  ) {}

  async execute(
    requestUpdatePasswordTokenDTO: RequestUpdatePasswordTokenDTO
  ): Promise<void> {
    const emailVo = EmailVo.create(requestUpdatePasswordTokenDTO.email)

    const user = await this.userRepository.findUserByEmail(emailVo.value)

    const token = await this.updatePasswordTokenService.create(user.id)

    const payload = new UpdatePasswordTokenEvent(
      user.email.value,
      user.name,
      `${token.token}`
    )

    this.eventEmitter.emit(EventName.UPDATE_PASSWORD_TOKEN, payload)
  }
}
