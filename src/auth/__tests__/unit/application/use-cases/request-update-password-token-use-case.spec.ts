import { EventEmitter2 } from '@nestjs/event-emitter'
import { Test, TestingModule } from '@nestjs/testing'
import { createMockUserEntity } from 'src/auth/__tests__/data'
import { RequestUpdatePasswordTokenUseCase } from 'src/auth/application/use-cases/request-update-password-token/request-update-password-token.use-case'
import {
  AUTH_REPOSITORY_TOKEN,
  UPDATE_PASSWORD_TOKEN_SERVICE,
} from 'src/auth/domain/interfaces'
import { EventName, UpdatePasswordTokenEvent } from 'src/shared/contracts'
import { InvalidEmailFormatError, UserNotFound } from 'src/shared/errors'

const VALID_INPUT = {
  email: 'test@test.com',
}
const MOCKED_RESOLVED_TOKEN_VALUE = '123456'

const userMock = createMockUserEntity()

const userRepositoryMock = {
  findUserByEmail: jest.fn().mockResolvedValue(userMock),
}

const updatePasswordTokenServiceMock = {
  create: jest.fn().mockResolvedValue({
    token: MOCKED_RESOLVED_TOKEN_VALUE,
  }),
}

const eventEmitterMock = {
  emit: jest.fn(),
}
describe('RequestUpdatePasswordTokenUseCase', () => {
  let requestUpdatePasswordTokenUseCase: RequestUpdatePasswordTokenUseCase

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        RequestUpdatePasswordTokenUseCase,
        { provide: AUTH_REPOSITORY_TOKEN, useValue: userRepositoryMock },
        {
          provide: UPDATE_PASSWORD_TOKEN_SERVICE,
          useValue: updatePasswordTokenServiceMock,
        },
        {
          provide: EventEmitter2,
          useValue: eventEmitterMock,
        },
      ],
    }).compile()

    requestUpdatePasswordTokenUseCase =
      moduleRef.get<RequestUpdatePasswordTokenUseCase>(
        RequestUpdatePasswordTokenUseCase
      )
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('should be defined', () => {
    expect(requestUpdatePasswordTokenUseCase).toBeDefined()
  })

  describe('execute', () => {
    it('should be defined', () => {
      expect(requestUpdatePasswordTokenUseCase.execute).toBeDefined()
    })

    it('should not throw error when call requestUpdatePasswordTokenUseCase.execute', async () => {
      await requestUpdatePasswordTokenUseCase.execute(VALID_INPUT)

      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalled()
      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalledWith(
        VALID_INPUT.email
      )
      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalledTimes(1)

      expect(updatePasswordTokenServiceMock.create).toHaveBeenCalled()
      expect(updatePasswordTokenServiceMock.create).toHaveBeenCalledWith(
        userMock.id
      )
      expect(updatePasswordTokenServiceMock.create).toHaveBeenCalledTimes(1)

      expect(eventEmitterMock.emit).toHaveBeenCalled()
      expect(eventEmitterMock.emit).toHaveBeenCalledTimes(1)
      expect(eventEmitterMock.emit).toHaveBeenCalledWith(
        EventName.UPDATE_PASSWORD_TOKEN,
        new UpdatePasswordTokenEvent(
          userMock.email.value,
          userMock.name,
          MOCKED_RESOLVED_TOKEN_VALUE
        )
      )
    })

    it('should throw error if pass a invalid email', async () => {
      const invalidEmail = { email: 'invalid-email' }

      await expect(
        requestUpdatePasswordTokenUseCase.execute(invalidEmail)
      ).rejects.toThrow(InvalidEmailFormatError)

      expect(userRepositoryMock.findUserByEmail).not.toHaveBeenCalled()
      expect(updatePasswordTokenServiceMock.create).not.toHaveBeenCalled()
    })

    it('should throw error if user not found', async () => {
      const data = { email: 'no-email@test.com' }

      userRepositoryMock.findUserByEmail.mockRejectedValueOnce(
        new UserNotFound('User not found')
      )

      await expect(
        requestUpdatePasswordTokenUseCase.execute(data)
      ).rejects.toThrow(UserNotFound)

      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalled()
      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalledWith(
        data.email
      )
      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalledTimes(1)

      expect(updatePasswordTokenServiceMock.create).not.toHaveBeenCalled()
    })
  })
})
