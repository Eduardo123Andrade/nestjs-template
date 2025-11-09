import { ISendMailOptions, MailerService } from '@nestjs-modules/mailer'
import { Inject, Injectable } from '@nestjs/common'
import { type ConfigType } from '@nestjs/config'
import { emailConfig } from 'src/notification/config'
import { IEmailService } from 'src/notification/domain/interfaces'
import { SendEmailPayload } from 'src/notification/domain/types'
import { IncompleteEmailDataError } from 'src/notification/errors'

@Injectable()
export class MailService implements IEmailService {
  constructor(
    @Inject(emailConfig.KEY)
    private readonly emailConfiguration: ConfigType<typeof emailConfig>,
    private readonly mailerService: MailerService
  ) {}

  async send(payload: SendEmailPayload): Promise<void> {
    if (!payload.to || !payload.htmlBody) {
      throw new IncompleteEmailDataError()
    }

    const data: ISendMailOptions = {
      to: payload.to,
      from: this.emailConfiguration.emailFrom,
      html: payload.htmlBody,
      subject: payload.subject,
    }

    await this.mailerService.sendMail(data)
  }
}
