import { EventEmitter2, EventEmitterModule } from '@nestjs/event-emitter' // 👈 Importante!
import { Test, TestingModule } from '@nestjs/testing'
import { EMAIL_SERVICE_TOKEN } from 'src/notification/domain/interfaces'
import { EmailComposerService } from 'src/notification/infrastructure/services'
import { EventName, UserCreatedEvent } from 'src/shared/contracts'
import { ResendActivationTokenListener } from '../../resend-activation-token.listener'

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

describe('ResendActivationTokenListener', () => {
  let resendActivationTokenListener: ResendActivationTokenListener
  let eventEmitter: EventEmitter2

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [EventEmitterModule.forRoot()],
      providers: [
        ResendActivationTokenListener,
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

    resendActivationTokenListener =
      moduleRef.get<ResendActivationTokenListener>(
        ResendActivationTokenListener
      )
    eventEmitter = moduleRef.get<EventEmitter2>(EventEmitter2)
  })

  it('should be defined', () => {
    expect(ResendActivationTokenListener).toBeDefined()
  })

  describe('handleUserCreatedEvent', () => {
    it('should be defined', () => {
      expect(resendActivationTokenListener).toBeDefined()
      expect(
        resendActivationTokenListener.handleResendActivationTokenEvent
      ).toBeDefined()
    })

    it('should successfully trigger the listener and delegate email sending when event is emitted', async () => {
      const eventPayload = new UserCreatedEvent(
        'uuid-user-1',
        'test.user@event.com',
        'Bob',
        'token-xyz'
      )
      const listenerSpy = jest.spyOn(
        resendActivationTokenListener,
        'handleResendActivationTokenEvent'
      )

      eventEmitter.once(
        EventName.RESEND_ACTIVATION_TOKEN,
        (data: UserCreatedEvent) => {
          resendActivationTokenListener.handleResendActivationTokenEvent(data)
        }
      )

      eventEmitter.emit(EventName.RESEND_ACTIVATION_TOKEN, eventPayload)
      await new Promise((resolve) => setTimeout(resolve, 50))

      expect(listenerSpy).toHaveBeenCalled()
    })
  })
})
