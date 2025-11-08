import { Test, TestingModule } from '@nestjs/testing'
import { EMAIL_SERVICE_TOKEN } from 'src/notification/domain/interfaces'
import { EmailComposerService } from 'src/notification/infrastructure/services'
import { UpdatePasswordTokenEvent } from 'src/shared/contracts'
import { PasswordUpdateTokenListener } from '../../password-update-token.listener'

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

describe('PasswordUpdateTokenListener', () => {
  let passwordUpdateTokenListener: PasswordUpdateTokenListener

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        PasswordUpdateTokenListener,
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

    passwordUpdateTokenListener = moduleRef.get<PasswordUpdateTokenListener>(
      PasswordUpdateTokenListener
    )
  })

  it('should be defined', () => {
    expect(PasswordUpdateTokenListener).toBeDefined()
  })

  describe('handleUpdatePasswordTokenEvent', () => {
    it('should be defined', () => {
      expect(passwordUpdateTokenListener).toBeDefined()
      expect(
        passwordUpdateTokenListener.handleUpdatePasswordTokenEvent
      ).toBeDefined()
    })

    it('should to send a email successfully', async () => {
      const payload = new UpdatePasswordTokenEvent(
        'test@test.com',
        'John Due',
        'token'
      )

      await expect(
        passwordUpdateTokenListener.handleUpdatePasswordTokenEvent(payload)
      ).resolves.not.toThrow()

      expect(
        composerServiceMock.composeRequestPasswordToken
      ).toHaveBeenCalledTimes(1)

      expect(
        composerServiceMock.composeRequestPasswordToken
      ).toHaveBeenCalledWith(
        new UpdatePasswordTokenEvent(payload.email, payload.name, payload.token)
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
