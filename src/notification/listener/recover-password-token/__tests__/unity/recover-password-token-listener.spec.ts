import { Test, TestingModule } from '@nestjs/testing'
import { EMAIL_SERVICE_TOKEN } from 'src/notification/domain/interfaces'
import { EmailComposerService } from 'src/notification/infrastructure/services'
import { RecoverPasswordTokenEvent } from 'src/shared/contracts'
import { RecoverPasswordTokenListener } from '../../recover-password-token.listener'

const MOCK_ACTIVATION_EMAIL_RESOLVE_VALUE = {
  subject: 'Ative sua conta',
  htmlBody: '<h1>TESTE EMAIL</h1>',
}

const composerServiceMock = {
  composeRequestPasswordToken: jest
    .fn()
    .mockReturnValue(MOCK_ACTIVATION_EMAIL_RESOLVE_VALUE),
}
const emailServiceMock = {
  send: jest.fn(),
}

describe('RecoverPasswordTokenListener', () => {
  let passwordUpdateTokenListener: RecoverPasswordTokenListener

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        RecoverPasswordTokenListener,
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

    passwordUpdateTokenListener = moduleRef.get<RecoverPasswordTokenListener>(
      RecoverPasswordTokenListener
    )
  })

  it('should be defined', () => {
    expect(RecoverPasswordTokenListener).toBeDefined()
  })

  describe('handleRecoverPasswordTokenEvent', () => {
    it('should be defined', () => {
      expect(passwordUpdateTokenListener).toBeDefined()
      expect(
        passwordUpdateTokenListener.handleRecoverPasswordTokenEvent
      ).toBeDefined()
    })

    it('should to send a email successfully', async () => {
      const payload = new RecoverPasswordTokenEvent(
        'test@test.com',
        'John Due',
        'token'
      )

      await expect(
        passwordUpdateTokenListener.handleRecoverPasswordTokenEvent(payload)
      ).resolves.not.toThrow()

      expect(
        composerServiceMock.composeRequestPasswordToken
      ).toHaveBeenCalledTimes(1)

      expect(
        composerServiceMock.composeRequestPasswordToken
      ).toHaveBeenCalledWith(
        new RecoverPasswordTokenEvent(
          payload.email,
          payload.name,
          payload.token
        )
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
