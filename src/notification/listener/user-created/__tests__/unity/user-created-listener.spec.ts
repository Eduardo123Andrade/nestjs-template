import { Test, TestingModule } from '@nestjs/testing'
import { UserCreatedListener } from '../../user-created.listener'
import { EmailComposerService } from 'src/notification/infrastructure/services'
import { EMAIL_SERVICE_TOKEN } from 'src/notification/domain/interfaces'
import { UserCreatedEvent } from 'src/shared/contracts'

const MOCK_ACTIVATION_EMAIL_RESOLVE_VALUE = {
  subject: 'Ative sua conta',
  htmlBody: '<h1>TESTE EMAIL</h1>',
}

const composerServiceMock = {
  composeActivationEmail: jest
    .fn()
    .mockReturnValue(MOCK_ACTIVATION_EMAIL_RESOLVE_VALUE),
}
const emailServiceMock = {
  send: jest.fn(),
}

describe('UserCreatedListener', () => {
  let userCreatedListener: UserCreatedListener

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        UserCreatedListener,
        {
          provide: EmailComposerService,
          useValue: composerServiceMock,
        },
        {
          provide: EMAIL_SERVICE_TOKEN,
          useValue: emailServiceMock,
        },
      ],
    }).compile()

    userCreatedListener =
      moduleRef.get<UserCreatedListener>(UserCreatedListener)
  })

  it('should be defined', () => {
    expect(UserCreatedListener).toBeDefined()
  })

  describe('handleUserCreatedEvent', () => {
    it('should be defined', () => {
      expect(userCreatedListener).toBeDefined()
      expect(userCreatedListener.handleUserCreatedEvent).toBeDefined()
    })

    it('should to send a email successfully', async () => {
      const payload = new UserCreatedEvent(
        'user-id',
        'test@test.com',
        'John Due',
        'token'
      )

      await expect(
        userCreatedListener.handleUserCreatedEvent(payload)
      ).resolves.not.toThrow()

      expect(composerServiceMock.composeActivationEmail).toHaveBeenCalledTimes(
        1
      )

      expect(composerServiceMock.composeActivationEmail).toHaveBeenCalledWith(
        expect.objectContaining({
          email: payload.email,
          userName: payload.name,
          token: payload.activationToken,
        })
      )

      expect(emailServiceMock.send).toHaveBeenCalledTimes(1)
      expect(emailServiceMock.send).toHaveBeenCalledWith(
        expect.objectContaining({
          to: payload.email,
          subject: MOCK_ACTIVATION_EMAIL_RESOLVE_VALUE.subject,
          htmlBody: MOCK_ACTIVATION_EMAIL_RESOLVE_VALUE.htmlBody,
        })
      )
    })
  })
})
