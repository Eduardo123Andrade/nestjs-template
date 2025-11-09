import { MailerModule, MailerService } from '@nestjs-modules/mailer'
import { ConfigModule, type ConfigType } from '@nestjs/config'
import { Test, TestingModule } from '@nestjs/testing'
import { emailConfig } from 'src/notification/config'
import { MailService } from '../../mail.service'
import { SendEmailPayload } from 'src/notification/domain/types'

const mockSendMail = jest.fn().mockResolvedValue(true)

describe('MailService', () => {
  let service: MailService
  let mailerService: MailerService

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [MailService, MailerService],
      imports: [
        ConfigModule.forRoot({
          load: [emailConfig],
        }),
        MailerModule.forRootAsync({
          imports: [ConfigModule.forFeature(emailConfig)],
          inject: [emailConfig.KEY],
          useFactory: (emailConfiguration: ConfigType<typeof emailConfig>) => {
            return {
              transport: {
                from: emailConfiguration.emailFrom,
                host: emailConfiguration.emailHost,
                port: emailConfiguration.emailPort,
                secure: emailConfiguration.emailSecure,
                auth: {
                  user: emailConfiguration.emailUser,
                  pass: emailConfiguration.emailPassword,
                },
                tls: {
                  ciphers: 'CRAM-MD5',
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
    })
      .overrideProvider(MailerService)
      .useValue({ sendMail: mockSendMail })
      .compile()

    service = moduleRef.get<MailService>(MailService)
    mailerService = moduleRef.get<MailerService>(MailerService)

    jest.clearAllMocks()
  })

  it('should be defined', () => {
    expect(MailService).toBeDefined()
  })

  describe('send', () => {
    it('should be defined', () => {
      expect(service).toBeDefined()
      expect(service.send).toBeDefined()
    })

    it('should successfully call the SendGrid API with the correctly formatted payload', async () => {
      const payload: SendEmailPayload = {
        to: 'bafihi2599@keevle.com',
        subject: 'Test Subject',
        htmlBody: '<h1>Test Body</h1>',
      }

      await service.send(payload)

      expect(mailerService.sendMail).toHaveBeenCalledTimes(1)

      expect(mockSendMail).toHaveBeenCalledWith(
        expect.objectContaining({
          to: payload.to,
          html: payload.htmlBody,
        })
      )
    })
  })
})
