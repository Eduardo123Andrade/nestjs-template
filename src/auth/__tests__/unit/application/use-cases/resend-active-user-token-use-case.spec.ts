import { EventEmitter2 } from '@nestjs/event-emitter'
import { Test, TestingModule } from '@nestjs/testing'
import { ResendActiveUserTokenUseCase } from 'src/auth/application'
import {
  ACTIVE_USER_TOKEN_SERVICE,
  AUTH_REPOSITORY_TOKEN,
} from 'src/auth/domain/interfaces'
import { EventName, UserCreatedEvent } from 'src/shared/contracts'
import { InvalidEmailFormatError } from 'src/shared/errors'

const MOCKED_RESOLVED_TOKEN_VALUE = '123456'

const activeUserTokenServiceMock = {
  create: jest.fn().mockResolvedValue({
    token: MOCKED_RESOLVED_TOKEN_VALUE,
  }),
  find: jest.fn().mockResolvedValue({
    token: MOCKED_RESOLVED_TOKEN_VALUE,
  }),
}

const authRepositoryMock = {
  findUserByEmail: jest.fn().mockResolvedValue({
    email: { value: 'test@test.com' },
    id: 'user-id',
    name: 'John',
  }),
}

const eventEmitterMock = {
  emit: jest.fn(),
}

describe('ResendActiveUserTokenUseCase', () => {
  let resendActiveUserTokenUseCase: ResendActiveUserTokenUseCase

  beforeEach(async () => {
    jest.clearAllMocks()

    const moduleRed: TestingModule = await Test.createTestingModule({
      providers: [
        ResendActiveUserTokenUseCase,
        {
          provide: ACTIVE_USER_TOKEN_SERVICE,
          useValue: activeUserTokenServiceMock,
        },
        {
          provide: AUTH_REPOSITORY_TOKEN,
          useValue: authRepositoryMock,
        },
        { provide: EventEmitter2, useValue: eventEmitterMock },
      ],
    }).compile()

    resendActiveUserTokenUseCase = moduleRed.get<ResendActiveUserTokenUseCase>(
      ResendActiveUserTokenUseCase
    )
  })

  it('should be defined', () => {
    expect(resendActiveUserTokenUseCase).toBeDefined()
    expect(resendActiveUserTokenUseCase.execute).toBeDefined()
  })

  it('should call activeUserTokenService.create with correct values', async () => {
    const userId = 'user-id'
    const userEmail = 'test@test.com'

    await resendActiveUserTokenUseCase.execute(userEmail)

    expect(authRepositoryMock.findUserByEmail).toHaveBeenCalledWith(userEmail)
    expect(authRepositoryMock.findUserByEmail).toHaveBeenCalledTimes(1)

    expect(activeUserTokenServiceMock.create).toHaveBeenCalledWith(userId)
    expect(activeUserTokenServiceMock.create).toHaveBeenCalledTimes(1)

    expect(eventEmitterMock.emit).toHaveBeenCalled()
    expect(eventEmitterMock.emit).toHaveBeenCalledWith(
      EventName.RESEND_ACTIVATION_TOKEN,
      new UserCreatedEvent(
        userId,
        userEmail,
        'John',
        MOCKED_RESOLVED_TOKEN_VALUE
      )
    )
  })

  it('should propagate error if authRepository.findUserByEmail throws', async () => {
    const userEmail = 'wrong-email-format'

    authRepositoryMock.findUserByEmail.mockRejectedValueOnce(
      new InvalidEmailFormatError()
    )

    await expect(
      resendActiveUserTokenUseCase.execute(userEmail)
    ).rejects.toThrow(InvalidEmailFormatError)

    expect(authRepositoryMock.findUserByEmail).not.toHaveBeenCalled()
    expect(authRepositoryMock.findUserByEmail).toHaveBeenCalledTimes(0)

    expect(activeUserTokenServiceMock.create).not.toHaveBeenCalled()
  })
})
