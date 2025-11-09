import { ActivationEmailPayload } from 'src/notification/domain/types'
import { EmailComposerService } from '../../email-composer.service'
import { RecoverPasswordTokenEvent } from 'src/shared/contracts'

describe('EmailComposerService', () => {
  let service: EmailComposerService

  beforeEach(() => {
    service = new EmailComposerService()
  })

  it('should be defined', () => {
    expect(EmailComposerService).toBeDefined()
  })

  describe('composeActivationEmail', () => {
    it('should be defined', () => {
      expect(service).toBeDefined()
      expect(service.composeActivationEmail).toBeDefined()
    })

    it('should correctly embed link and username into the email body', () => {
      const payload: ActivationEmailPayload = {
        userName: 'John Doe',
        email: 'test@test.com',
        token: '123',
      }

      const result = service.composeActivationEmail(payload)

      expect(result).toBeDefined()
      expect(result.subject).toBe('Ative sua conta')
      expect(result.htmlBody).toContain(payload.userName)
      expect(result.htmlBody).toContain(payload.token)
    })
  })

  describe('composeResendActivationToken', () => {
    it('should be defined', () => {
      expect(service).toBeDefined()
      expect(service.composeResendActivationToken).toBeDefined()
    })

    it('should correctly embed link and username into the email body', () => {
      const payload: ActivationEmailPayload = {
        userName: 'John Doe',
        email: 'test@test.com',
        token: '123',
      }

      const result = service.composeResendActivationToken(payload)

      expect(result).toBeDefined()
      expect(result.subject).toBe('Ative sua conta')
      expect(result.htmlBody).toContain(payload.userName)
      expect(result.htmlBody).toContain(payload.token)
    })
  })

  describe('composeRequestPasswordToken', () => {
    it('should be defined', () => {
      expect(service).toBeDefined()
      expect(service.composeRequestPasswordToken).toBeDefined()
    })

    it('should correctly embed link and username into the email body', () => {
      const payload: RecoverPasswordTokenEvent = {
        name: 'John Doe',
        email: 'test@test.com',
        token: '123',
      }

      const result = service.composeRequestPasswordToken(payload)

      expect(result).toBeDefined()
      expect(result.subject).toBe('Atualize sua senha')
      expect(result.htmlBody).toContain(payload.name)
      expect(result.htmlBody).toContain(payload.token)
    })
  })
})
