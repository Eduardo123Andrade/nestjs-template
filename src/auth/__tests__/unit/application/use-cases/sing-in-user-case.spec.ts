import { Test, TestingModule } from '@nestjs/testing'
import { createMockUserEntityFromDb } from 'src/auth/__tests__/data'
import { SignInUseCase } from 'src/auth/application'
import {
  AUTH_REPOSITORY_TOKEN,
  AUTH_TOKEN_SERVICE_TOKEN,
  HASH_PASSWORD_TOKEN,
} from 'src/auth/domain/interfaces'
import { InvalidCredential, UserIsNotActive } from 'src/auth/errors'
import { UserStatusEnum } from 'src/auth/utilities'
import { InvalidEmailFormatError } from 'src/shared/errors'

const VALID_EMAIL = 'test@user.com'

const RAW_INPUT = {
  email: VALID_EMAIL,
  password: 'StrongP@ss123',
}

const userRepositoryMock = {
  findUserByEmail: jest.fn(),
}

const authTokenServiceMock = {
  generateToken: jest.fn().mockResolvedValue(Promise.resolve('SOME_TOKEN')),
}

const hashPasswordServiceMock = {
  compare: jest.fn().mockResolvedValue(true),
}

describe('SingInUSeCase', () => {
  let singInUseCase: SignInUseCase

  beforeEach(async () => {
    userRepositoryMock.findUserByEmail.mockResolvedValue(
      Promise.resolve(createMockUserEntityFromDb())
    )

    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        { provide: SignInUseCase, useClass: SignInUseCase },
        { provide: AUTH_REPOSITORY_TOKEN, useValue: userRepositoryMock },
        { provide: AUTH_TOKEN_SERVICE_TOKEN, useValue: authTokenServiceMock },
        { provide: HASH_PASSWORD_TOKEN, useValue: hashPasswordServiceMock },
      ],
    }).compile()

    singInUseCase = moduleRef.get<SignInUseCase>(SignInUseCase)
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('should be defined', () => {
    expect(singInUseCase).toBeDefined()
  })

  describe('execute', () => {
    it('should be defined', () => {
      expect(singInUseCase.execute).toBeDefined()
    })

    it('should return a SignInResponse', async () => {
      const response = await singInUseCase.execute(RAW_INPUT)

      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalled()
      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalledWith(
        RAW_INPUT.email
      )
      expect(response).toBeDefined()
      expect(response).toHaveProperty('accessToken')
      expect(response).toHaveProperty('userName')
    })

    it('should throw a error if use a invalid email', async () => {
      const invalidInput = { ...RAW_INPUT, email: 'not-valid-email' }

      await expect(singInUseCase.execute(invalidInput)).rejects.toThrow(
        InvalidEmailFormatError
      )

      expect(userRepositoryMock.findUserByEmail).not.toHaveBeenCalled()
      expect(hashPasswordServiceMock.compare).not.toHaveBeenCalled()
      expect(authTokenServiceMock.generateToken).not.toHaveBeenCalled()
    })

    it('should throw a error if the user is not found', async () => {
      userRepositoryMock.findUserByEmail.mockRejectedValueOnce(
        new InvalidCredential()
      )

      await expect(singInUseCase.execute(RAW_INPUT)).rejects.toThrow(
        InvalidCredential
      )
      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalled()
      expect(hashPasswordServiceMock.compare).not.toHaveBeenCalled()
      expect(authTokenServiceMock.generateToken).not.toHaveBeenCalled()
    })

    it('should throw a error if the user is not active', async () => {
      userRepositoryMock.findUserByEmail.mockReturnValue(
        Promise.resolve(createMockUserEntityFromDb(UserStatusEnum.INACTIVE))
      )

      await expect(singInUseCase.execute(RAW_INPUT)).rejects.toThrow(
        UserIsNotActive
      )

      expect(userRepositoryMock.findUserByEmail).toHaveBeenCalled()
      expect(hashPasswordServiceMock.compare).toHaveBeenCalled()
      expect(authTokenServiceMock.generateToken).not.toHaveBeenCalled()
    })

    it('should throw a error if the password is wrong', async () => {
      hashPasswordServiceMock.compare.mockResolvedValue(false)

      await expect(singInUseCase.execute(RAW_INPUT)).rejects.toThrow(
        InvalidCredential
      )
      expect(authTokenServiceMock.generateToken).not.toHaveBeenCalled()
    })
  })
})
