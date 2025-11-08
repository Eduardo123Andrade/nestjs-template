import { SendEmailPayload } from 'src/notification/domain/types'
import { IncompleteEmailDataError } from 'src/notification/errors'
import { MailService } from '../../mail.service'

const MOCK_SENDER_EMAIL = 'noreply@template_example.com'

const mockConfigService = {
  emailFrom: MOCK_SENDER_EMAIL,
}

const mockSendGridClient = {
  sendMail: jest.fn().mockResolvedValue([{ statusCode: 202 }]),
}

describe('MailService', () => {
  let service: MailService

  beforeEach(() => {
    service = new MailService(
      mockConfigService as any,
      mockSendGridClient as any
    )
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

    it('should format the payload and call the external API client', async () => {
      const payload: SendEmailPayload = {
        to: 'bafihi2599@keevle.com',
        subject: 'Test Subject',
        htmlBody: '<h1>Test Body</h1>',
      }

      await service.send(payload)

      expect(mockSendGridClient.sendMail).toHaveBeenCalledTimes(1)

      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const [callArgs] = mockSendGridClient.sendMail.mock.calls[0]

      expect(callArgs).toMatchObject({
        to: 'bafihi2599@keevle.com',
        from: MOCK_SENDER_EMAIL,
        html: '<h1>Test Body</h1>',
        subject: 'Test Subject',
      })
    })

    it('should throw IncompleteEmailDataError when "to" is missing', async () => {
      const payload: SendEmailPayload = {
        to: '',
        subject: 'Test Subject',
        htmlBody: '<h1>Test Body</h1>',
      }

      await expect(service.send(payload)).rejects.toThrow(
        IncompleteEmailDataError
      )
    })

    it('should throw IncompleteEmailDataError when "htmlBody" is missing', async () => {
      const payload: SendEmailPayload = {
        to: 'bafihi2599@keevle.com',
        subject: 'Test Subject',
        htmlBody: '',
      }

      await expect(service.send(payload)).rejects.toThrow(
        IncompleteEmailDataError
      )
    })

    it('should throw IncompleteEmailDataError when both "to" and "htmlBody" are missing', async () => {
      const payload: SendEmailPayload = {
        to: '',
        subject: 'Test Subject',
        htmlBody: '',
      }

      await expect(service.send(payload)).rejects.toThrow(
        IncompleteEmailDataError
      )
    })
  })
})
