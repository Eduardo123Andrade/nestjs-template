import { Inject, Injectable } from '@nestjs/common'
import { OnEvent } from '@nestjs/event-emitter'
import {
  EMAIL_SERVICE_TOKEN,
  type IEmailService,
} from 'src/notification/domain/interfaces'
import { EventName, UpdatePasswordTokenEvent } from 'src/shared/contracts'
import { EmailComposerService } from '../../infrastructure/services'

@Injectable()
export class PasswordUpdateTokenListener {
  constructor(
    private readonly composerService: EmailComposerService,
    @Inject(EMAIL_SERVICE_TOKEN)
    private readonly emailService: IEmailService
  ) {}

  @OnEvent(EventName.UPDATE_PASSWORD_TOKEN)
  async handleUpdatePasswordTokenEvent(event: UpdatePasswordTokenEvent) {
    const compositionPayload: UpdatePasswordTokenEvent = {
      email: event.email,
      name: event.name,
      token: event.token,
    }

    const { subject, htmlBody } =
      this.composerService.composeRequestPasswordToken(compositionPayload)

    await this.emailService.send({ to: event.email, subject, htmlBody })
  }
}
