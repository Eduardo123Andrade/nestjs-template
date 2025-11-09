import { Inject, Injectable } from '@nestjs/common'
import { OnEvent } from '@nestjs/event-emitter'
import {
  EMAIL_SERVICE_TOKEN,
  type IEmailService,
} from 'src/notification/domain/interfaces'
import { EventName, RecoverPasswordTokenEvent } from 'src/shared/contracts'
import { EmailComposerService } from '../../infrastructure/services'

@Injectable()
export class RecoverPasswordTokenListener {
  constructor(
    private readonly composerService: EmailComposerService,
    @Inject(EMAIL_SERVICE_TOKEN)
    private readonly emailService: IEmailService
  ) {}

  @OnEvent(EventName.RECOVER_PASSWORD_TOKEN)
  async handleRecoverPasswordTokenEvent(event: RecoverPasswordTokenEvent) {
    const compositionPayload: RecoverPasswordTokenEvent = {
      email: event.email,
      name: event.name,
      token: event.token,
    }

    const { subject, htmlBody } =
      this.composerService.composeRequestPasswordToken(compositionPayload)

    await this.emailService.send({ to: event.email, subject, htmlBody })
  }
}
