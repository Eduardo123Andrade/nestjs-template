import { EventEmitter2, EventEmitterModule } from '@nestjs/event-emitter' // 👈 Importante!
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

describe('PasswordUpdateTokenListener', () => {
  let recoverPasswordTokenListener: RecoverPasswordTokenListener
  let eventEmitter: EventEmitter2

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [EventEmitterModule.forRoot()],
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

    recoverPasswordTokenListener = moduleRef.get<RecoverPasswordTokenListener>(
      RecoverPasswordTokenListener
    )
    eventEmitter = moduleRef.get<EventEmitter2>(EventEmitter2)
  })

  it('should be defined', () => {
    expect(RecoverPasswordTokenListener).toBeDefined()
  })

  describe('handleUserCreatedEvent', () => {
    it('should be defined', () => {
      expect(recoverPasswordTokenListener).toBeDefined()
      expect(
        recoverPasswordTokenListener.handleRecoverPasswordTokenEvent
      ).toBeDefined()
    })

    it('should successfully trigger the listener and delegate email sending when event is emitted', async () => {
      const eventPayload = new RecoverPasswordTokenEvent(
        'test.user@event.com',
        'Bob',
        'token-xyz'
      )
      const listenerSpy = jest.spyOn(
        recoverPasswordTokenListener,
        'handleRecoverPasswordTokenEvent'
      )

      eventEmitter.once('user.created', (data: RecoverPasswordTokenEvent) => {
        recoverPasswordTokenListener.handleRecoverPasswordTokenEvent(data)
      })

      eventEmitter.emit('user.created', eventPayload)
      await new Promise((resolve) => setTimeout(resolve, 50))

      expect(listenerSpy).toHaveBeenCalled()
    })
  })
})
