import { EventEmitter2 } from '@nestjs/event-emitter'
import { Test, TestingModule } from '@nestjs/testing'
import { createMockUserEntity } from 'src/auth/__tests__/data'
import { RequestRecoverPasswordTokenUseCase } from 'src/auth/application/use-cases/request-recover-password-token/request-recover-password-token.use-case'
import {
  AUTH_REPOSITORY_TOKEN,
  RECOVER_PASSWORD_TOKEN_SERVICE,
} from 'src/auth/domain/interfaces'
import { EventName, RecoverPasswordTokenEvent } from 'src/shared/contracts'
import { InvalidEmailFormatError, UserNotFound } from 'src/shared/errors'

const VALID_INPUT = {
  email: 'test@test.com',
}
const MOCKED_RESOLVED_TOKEN_VALUE = '123456'

const userMock = createMockUserEntity()

const userRepositoryMock = {
  findUserByEmail: jest.fn().mockResolvedValue(userMock),
}

const recoverPasswordTokenServiceMock = {
  create: jest.fn().mockResolvedValue({
    token: MOCKED_RESOLVED_TOKEN_VALUE,
  }),
}

const eventEmitterMock = {
  emit: jest.fn(),
}
describe('RequestRecoverPasswordTokenUseCase', () => {
  let requestRecoverPasswordTokenUseCase: RequestRecoverPasswordTokenUseCase

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        RequestRecoverPasswordTokenUseCase,
        { provide: AUTH_REPOSITORY_TOKEN, useValue: userRepositoryMock },
        {
          provide: RECOVER_PASSWORD_TOKEN_SERVICE,
          useValue: recoverPasswordTokenServiceMock,
        },
        {
          provide: EventEmitter2,
          useValue: eventEmitterMock,
        },
      ],
    }).compile()

    requestRecoverPasswordTokenUseCase =
      moduleRef.get<RequestRecoverPasswordTokenUseCase>(
        RequestRecoverPasswordTokenUseCase
      )
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('should be defined', () => {
    expect(requestRecoverPasswordTokenUseCase).toBeDefined()
  })

  describe('execute', () => {
    it('should be defined', () => {
      expect(requestRecoverPasswordTokenUseCase.execute).toBeDefined()
    })

    it('should not throw error when call requestRecoverPasswordTokenUseCase.execute', async () => {
      await requestRecoverPasswordTokenUseCase.execute(VALID_INPUT)

      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalled()
      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalledWith(
        VALID_INPUT.email
      )
      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalledTimes(1)

      expect(recoverPasswordTokenServiceMock.create).toHaveBeenCalled()
      expect(recoverPasswordTokenServiceMock.create).toHaveBeenCalledWith(
        userMock.id
      )
      expect(recoverPasswordTokenServiceMock.create).toHaveBeenCalledTimes(1)

      expect(eventEmitterMock.emit).toHaveBeenCalled()
      expect(eventEmitterMock.emit).toHaveBeenCalledTimes(1)
      expect(eventEmitterMock.emit).toHaveBeenCalledWith(
        EventName.RECOVER_PASSWORD_TOKEN,
        new RecoverPasswordTokenEvent(
          userMock.email.value,
          userMock.name,
          MOCKED_RESOLVED_TOKEN_VALUE
        )
      )
    })

    it('should throw error if pass a invalid email', async () => {
      const invalidEmail = { email: 'invalid-email' }

      await expect(
        requestRecoverPasswordTokenUseCase.execute(invalidEmail)
      ).rejects.toThrow(InvalidEmailFormatError)

      expect(userRepositoryMock.findUserByEmail).not.toHaveBeenCalled()
      expect(recoverPasswordTokenServiceMock.create).not.toHaveBeenCalled()
    })

    it('should throw error if user not found', async () => {
      const data = { email: 'no-email@test.com' }

      userRepositoryMock.findUserByEmail.mockRejectedValueOnce(
        new UserNotFound('User not found')
      )

      await expect(
        requestRecoverPasswordTokenUseCase.execute(data)
      ).rejects.toThrow(UserNotFound)

      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalled()
      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalledWith(
        data.email
      )
      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalledTimes(1)

      expect(recoverPasswordTokenServiceMock.create).not.toHaveBeenCalled()
    })
  })
})
