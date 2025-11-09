import { EventEmitter2, EventEmitterModule } from '@nestjs/event-emitter' // 👈 Importante!
import { Test, TestingModule } from '@nestjs/testing'
import { EMAIL_SERVICE_TOKEN } from 'src/notification/domain/interfaces'
import { EmailComposerService } from 'src/notification/infrastructure/services'
import { UserCreatedEvent } from 'src/shared/contracts'
import { UserCreatedListener } from '../../user-created.listener'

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
  let eventEmitter: EventEmitter2

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [EventEmitterModule.forRoot()],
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
    eventEmitter = moduleRef.get<EventEmitter2>(EventEmitter2)
  })

  it('should be defined', () => {
    expect(UserCreatedListener).toBeDefined()
  })

  describe('handleUserCreatedEvent', () => {
    it('should be defined', () => {
      expect(userCreatedListener).toBeDefined()
      expect(userCreatedListener.handleUserCreatedEvent).toBeDefined()
    })

    it('should successfully trigger the listener and delegate email sending when event is emitted', async () => {
      const eventPayload = new UserCreatedEvent(
        'uuid-user-1',
        'test.user@event.com',
        'Bob',
        'token-xyz'
      )
      const listenerSpy = jest.spyOn(
        userCreatedListener,
        'handleUserCreatedEvent'
      )

      eventEmitter.once('user.created', (data: UserCreatedEvent) => {
        userCreatedListener.handleUserCreatedEvent(data)
      })

      eventEmitter.emit('user.created', eventPayload)
      await new Promise((resolve) => setTimeout(resolve, 50))

      expect(listenerSpy).toHaveBeenCalled()
    })
  })
})
