import { Inject, Injectable } from '@nestjs/common'
import { OnEvent } from '@nestjs/event-emitter'
import {
  EMAIL_SERVICE_TOKEN,
  type IEmailService,
} from 'src/notification/domain/interfaces'
import { EventName, UserCreatedEvent } from 'src/shared/contracts'
import { ActivationEmailPayload } from '../../domain/types'
import { EmailComposerService } from '../../infrastructure/services'

@Injectable()
export class UserCreatedListener {
  constructor(
    private readonly composerService: EmailComposerService,
    @Inject(EMAIL_SERVICE_TOKEN)
    private readonly emailService: IEmailService
  ) {}

  @OnEvent(EventName.USER_CREATED)
  async handleUserCreatedEvent(event: UserCreatedEvent) {
    const compositionPayload: ActivationEmailPayload = {
      email: event.email,
      userName: event.name,
      token: event.activationToken,
    }
    const { subject, htmlBody } =
      this.composerService.composeActivationEmail(compositionPayload)

    await this.emailService.send({ to: event.email, subject, htmlBody })
  }
}
