import { Module } from '@nestjs/common'
import { ConfigModule, ConfigType } from '@nestjs/config'
import { emailConfig } from './config'
import { MailerModule } from '@nestjs-modules/mailer'
import { EmailComposerService, MailService } from './infrastructure/services'
import { EMAIL_SERVICE_TOKEN } from './domain/interfaces/'
import {
  RecoverPasswordTokenListener,
  ResendActivationTokenListener,
  UserCreatedListener,
} from './listener'
import { EventEmitterModule } from '@nestjs/event-emitter'

@Module({
  imports: [
    EventEmitterModule,
    ConfigModule.forFeature(emailConfig),
    MailerModule.forRootAsync({
      imports: [ConfigModule.forFeature(emailConfig)],
      inject: [emailConfig.KEY],
      useFactory: (emailConfiguration: ConfigType<typeof emailConfig>) => {
        return {
          transport: {
            host: emailConfiguration.emailHost,
            port: emailConfiguration.emailPort,
            secure: emailConfiguration.emailSecure,
            auth: {
              user: emailConfiguration.emailUser,
              pass: emailConfiguration.emailPassword,
            },
            tls: {
              minVersion: 'TLSv1',
              maxVersion: 'TLSv1.3',
              ciphers: 'ALL',
              rejectUnauthorized: false,
            },
          },
          defaults: {
            from: emailConfiguration.emailFrom,
          },
        }
      },
    }),
  ],
  providers: [
    UserCreatedListener,
    EmailComposerService,
    ResendActivationTokenListener,
    RecoverPasswordTokenListener,
    MailService,
    { provide: EMAIL_SERVICE_TOKEN, useClass: MailService },
  ],
})
export class NotificationModule {}
