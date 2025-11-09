import { Test, TestingModule } from '@nestjs/testing'
import { createMockUserEntityFromDb } from 'src/auth/__tests__/data'
import { UpdatePasswordUseCase } from 'src/auth/application'
import {
  AUTH_REPOSITORY_TOKEN,
  HASH_PASSWORD_TOKEN,
  RECOVER_PASSWORD_TOKEN_SERVICE,
} from 'src/auth/domain/interfaces'
import {
  ExpiredToken,
  InvalidCredential,
  NoMatchPasswordError,
} from 'src/auth/errors'
import {
  InvalidEmailFormatError,
  InvalidPasswordError,
  UserNotFound,
} from 'src/shared/errors'

const VALID_INPUT = {
  email: 'test@test.com',
  token: 'SAME_TOKEN',
  password: 'StrongP@assw0rd!',
  confirmPassword: 'StrongP@assw0rd!',
}

const mockedUser = createMockUserEntityFromDb()

const FAKE_HASH_PREFIX = 'TEST_HASH_'
const FAKE_HASH_SUFFIX =
  '123456789123456789123456789123456789123456789123456789'
const HASHED_PASSWORD = `${FAKE_HASH_PREFIX}password${FAKE_HASH_SUFFIX}`

const userRepositoryMock = {
  findUserByEmail: jest.fn(),
  updatePassword: jest.fn().mockReturnValue(true),
}

const hashPasswordMock = {
  hash: jest.fn().mockResolvedValue(HASHED_PASSWORD),
}

const recoverPasswordTokenServiceMock = {
  validateToken: jest.fn(),
}

describe('UpdatePasswordUseCase', () => {
  let updatePasswordUseCase: UpdatePasswordUseCase
  beforeEach(async () => {
    jest.clearAllMocks()

    userRepositoryMock.findUserByEmail.mockResolvedValue(mockedUser)

    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        UpdatePasswordUseCase,
        {
          provide: AUTH_REPOSITORY_TOKEN,
          useValue: userRepositoryMock,
        },
        {
          provide: HASH_PASSWORD_TOKEN,
          useValue: hashPasswordMock,
        },
        {
          provide: RECOVER_PASSWORD_TOKEN_SERVICE,
          useValue: recoverPasswordTokenServiceMock,
        },
      ],
    }).compile()

    updatePasswordUseCase = moduleRef.get<UpdatePasswordUseCase>(
      UpdatePasswordUseCase
    )
  })

  it('should be defined', () => {
    expect(updatePasswordUseCase).toBeDefined()
  })

  describe('execute', () => {
    it('should be defined', () => {
      expect(updatePasswordUseCase.execute).toBeDefined()
    })

    it('should return true, if the update was updated', async () => {
      const result = await updatePasswordUseCase.execute(VALID_INPUT)

      expect(result).toBe(true)

      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalled()
      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalledWith(
        VALID_INPUT.email
      )
      expect(hashPasswordMock.hash).toHaveBeenCalled()
      expect(hashPasswordMock.hash).toHaveBeenCalledWith(VALID_INPUT.password)
    })

    it('should return false, if the password isnt udpated', async () => {
      const invalidData = { ...VALID_INPUT, email: 'fake-email@test.com' }

      userRepositoryMock.updatePassword.mockResolvedValue(false)

      const result = await updatePasswordUseCase.execute(invalidData)

      expect(result).toBe(false)

      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalled()
      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalledWith(
        'fake-email@test.com'
      )
      expect(hashPasswordMock.hash).toHaveBeenCalled()
      expect(hashPasswordMock.hash).toHaveBeenCalledWith(VALID_INPUT.password)
    })

    it('should throw InvalidEmailFormatError if pass invalid email', async () => {
      const invalidData = { ...VALID_INPUT, email: 'invalid-email' }

      await expect(updatePasswordUseCase.execute(invalidData)).rejects.toThrow(
        InvalidEmailFormatError
      )

      expect(userRepositoryMock.findUserByEmail).not.toHaveBeenCalled()
      expect(hashPasswordMock.hash).not.toHaveBeenCalled()
    })

    it('should throw InvalidPasswordError if pass invalid password', async () => {
      const invalidData = { ...VALID_INPUT, password: '123' }

      await expect(updatePasswordUseCase.execute(invalidData)).rejects.toThrow(
        InvalidPasswordError
      )

      expect(userRepositoryMock.findUserByEmail).not.toHaveBeenCalled()
      expect(hashPasswordMock.hash).not.toHaveBeenCalled()
    })

    it('should throw InvalidPasswordError if pass invalid confirm password', async () => {
      const invalidData = { ...VALID_INPUT, confirmPassword: '123' }

      await expect(updatePasswordUseCase.execute(invalidData)).rejects.toThrow(
        InvalidPasswordError
      )

      expect(userRepositoryMock.findUserByEmail).not.toHaveBeenCalled()
      expect(hashPasswordMock.hash).not.toHaveBeenCalled()
    })

    it('should throw NoMatchPasswordError if the password dont match with confirmPassword', async () => {
      const invalidData = {
        ...VALID_INPUT,
        confirmPassword: 'Str0ngP@assw0rd!',
      }

      await expect(updatePasswordUseCase.execute(invalidData)).rejects.toThrow(
        NoMatchPasswordError
      )

      expect(userRepositoryMock.findUserByEmail).not.toHaveBeenCalled()
      expect(hashPasswordMock.hash).not.toHaveBeenCalled()
    })

    it('should throw InvalidCredential when user is not found', async () => {
      userRepositoryMock.findUserByEmail.mockRejectedValueOnce(
        new UserNotFound('User not found')
      )

      await expect(updatePasswordUseCase.execute(VALID_INPUT)).rejects.toThrow(
        InvalidCredential
      )

      expect(hashPasswordMock.hash).not.toHaveBeenCalled()
      expect(userRepositoryMock.updatePassword).not.toHaveBeenCalled()
    })

    it('should throw ExpiredTokenError when pass the expired date', async () => {
      recoverPasswordTokenServiceMock.validateToken.mockRejectedValueOnce(
        new ExpiredToken()
      )

      await expect(updatePasswordUseCase.execute(VALID_INPUT)).rejects.toThrow(
        ExpiredToken
      )

      expect(hashPasswordMock.hash).not.toHaveBeenCalled()
      expect(userRepositoryMock.updatePassword).not.toHaveBeenCalled()
    })

    it('should throw InvalidCredential it the token dont belong a this user', async () => {
      recoverPasswordTokenServiceMock.validateToken.mockRejectedValueOnce(
        new InvalidCredential()
      )

      await expect(updatePasswordUseCase.execute(VALID_INPUT)).rejects.toThrow(
        InvalidCredential
      )

      expect(hashPasswordMock.hash).not.toHaveBeenCalled()
      expect(userRepositoryMock.updatePassword).not.toHaveBeenCalled()
    })
  })
})
