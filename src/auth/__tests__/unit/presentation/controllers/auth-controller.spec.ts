import { Test, TestingModule } from '@nestjs/testing'
import {
  ActiveUserUseCase,
  RequestRecoverPasswordTokenUseCase,
  ResendActiveUserTokenUseCase,
  SignInUseCase,
  SignUpUseCase,
  UpdatePasswordUseCase,
} from 'src/auth/application'
import {
  ActiveUserTokenNotFound,
  ExpiredToken,
  NoMatchPasswordError,
} from 'src/auth/errors'
import { AuthController } from 'src/auth/presentation'
import { ActiveUserDto, CreateUserDto } from 'src/auth/presentation/dtos'
import {
  InvalidEmailFormatError,
  InvalidPasswordError,
  UserAlreadyExists,
  UserNotFound,
} from 'src/shared/errors'
import { InvalidCredential } from './../../../../errors/invalid-credential.error'
import { UserIsNotActive } from './../../../../errors/user-is-not-active.error'

const VALID_EMAIL = 'test@user.com'

const VALID_DTO_INPUT: CreateUserDto = {
  email: 'test@user.com',
  password: 'SecureP@ss123',
  name: 'Test',
  cpf: '11144477735',
  phone: '999999999',
  birthday: new Date('2000-01-01'),
}

const VALID_INPUT = {
  email: 'test@test.com',
  token: 'SAME_TOKEN',
  password: 'StrongP@assw0rd!',
  confirmPassword: 'StrongP@assw0rd!',
}

const VALID_ACTIVE_USER_DTO: ActiveUserDto = {
  token: '123456',
  userId: '0199d4ed-872c-7202-84f6-ffc15d472a91',
}

const VALID_LOGIN_USER_DTO = {
  email: VALID_EMAIL,
  password: 'StrongP@ss123',
}

const mockSignUpUseCase = {
  exec: jest.fn(),
}

const resendActiveUserTokenMock = {
  execute: jest.fn(),
}

const activeUserUseCaseMock = {
  execute: jest.fn(),
}

const signInUseCaseMock = {
  execute: jest.fn(),
}

const updatePasswordUseCaseMock = {
  execute: jest.fn(),
}

const requestRecoverPasswordTokenUseCaseMock = {
  execute: jest.fn(),
}

describe('AuthController', () => {
  let controller: AuthController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: SignUpUseCase, useValue: mockSignUpUseCase },
        {
          provide: ResendActiveUserTokenUseCase,
          useValue: resendActiveUserTokenMock,
        },
        {
          provide: ActiveUserUseCase,
          useValue: activeUserUseCaseMock,
        },
        {
          provide: SignInUseCase,
          useValue: signInUseCaseMock,
        },
        {
          provide: UpdatePasswordUseCase,
          useValue: updatePasswordUseCaseMock,
        },
        {
          provide: RequestRecoverPasswordTokenUseCase,
          useValue: requestRecoverPasswordTokenUseCaseMock,
        },
      ],
    }).compile()

    controller = module.get<AuthController>(AuthController)
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('should be defined', () => {
    expect(controller).toBeDefined()
    expect(controller.signUp).toBeDefined()
    expect(controller.resendActiveUserToken).toBeDefined()
  })

  describe('signUp', () => {
    it('should be defined', () => {
      expect(controller).toBeDefined()
      expect(controller.signUp).toBeDefined()
    })

    it('should have signUp method', () => {
      expect(controller.signUp).toBeDefined()
    })

    it('should call SignUpUseCase.exec and return success message (201)', async () => {
      mockSignUpUseCase.exec.mockResolvedValue(undefined)

      const result = await controller.signUp(VALID_DTO_INPUT)

      expect(mockSignUpUseCase.exec).toHaveBeenCalledWith(VALID_DTO_INPUT)

      expect(result.message).toBe(
        'Registration successful. Check your email for the activation link.'
      )
      expect(result.data).toBeNull()
    })

    it('should propagate UserAlreadyExists error from the Use Case', async () => {
      mockSignUpUseCase.exec.mockRejectedValue(
        new UserAlreadyExists('Email already in use.')
      )

      await expect(controller.signUp(VALID_DTO_INPUT)).rejects.toThrow(
        UserAlreadyExists
      )
      expect(mockSignUpUseCase.exec).toHaveBeenCalledTimes(1)
    })

    it('should propagate InvalidPasswordError error from the Use Case', async () => {
      mockSignUpUseCase.exec.mockRejectedValue(
        new InvalidPasswordError('Password too short.')
      )

      await expect(controller.signUp(VALID_DTO_INPUT)).rejects.toThrow(
        InvalidPasswordError
      )
      expect(mockSignUpUseCase.exec).toHaveBeenCalledTimes(1)
    })
  })

  describe('resendActiveUserToken', () => {
    it('should be defined', () => {
      expect(controller).toBeDefined()
      expect(controller.resendActiveUserToken).toBeDefined()
    })

    it('should call ResendActiveUserTokenUseCase.execute with correct email', async () => {
      const testEmail = 'test@teste.com'
      resendActiveUserTokenMock.execute.mockResolvedValue(undefined)

      await controller.resendActiveUserToken({ email: testEmail })

      expect(resendActiveUserTokenMock.execute).toHaveBeenCalledWith(testEmail)
      expect(resendActiveUserTokenMock.execute).toHaveBeenCalledTimes(1)
    })

    it('should propagate errors from ResendActiveUserTokenUseCase', async () => {
      const testEmail = 'wrong-format-email'
      const testError = new InvalidEmailFormatError()
      resendActiveUserTokenMock.execute.mockRejectedValue(testError)

      await expect(
        controller.resendActiveUserToken({ email: testEmail })
      ).rejects.toThrow('Invalid email format')

      expect(resendActiveUserTokenMock.execute).toHaveBeenCalledWith(testEmail)
      expect(resendActiveUserTokenMock.execute).toHaveBeenCalledTimes(1)
    })
  })

  describe('activeUser', () => {
    it('should be defined', () => {
      expect(controller).toBeDefined()
      expect(controller.activeUser).toBeDefined()
    })

    it('should call ActiveUserUseCase.execute and return success status (200)', async () => {
      activeUserUseCaseMock.execute.mockResolvedValue(undefined)

      await controller.activeUser(VALID_ACTIVE_USER_DTO)

      expect(activeUserUseCaseMock.execute).toHaveBeenCalledWith(
        VALID_ACTIVE_USER_DTO.userId,
        VALID_ACTIVE_USER_DTO.token
      )
    })

    it('should propagate UserNotFound error from the Use Case', async () => {
      activeUserUseCaseMock.execute.mockRejectedValue(
        new UserNotFound('User not found')
      )
      await expect(activeUserUseCaseMock.execute).rejects.toThrow(UserNotFound)

      expect(activeUserUseCaseMock.execute).toHaveBeenCalledTimes(1)
    })

    it('should propagate TokenNotFound error from the Use Case', async () => {
      activeUserUseCaseMock.execute.mockRejectedValue(
        new ActiveUserTokenNotFound()
      )
      await expect(activeUserUseCaseMock.execute).rejects.toThrow(
        ActiveUserTokenNotFound
      )

      expect(activeUserUseCaseMock.execute).toHaveBeenCalledTimes(1)
    })
  })

  describe('signIn', () => {
    it('should be defined', () => {
      expect(controller).toBeDefined()
      expect(controller.signIn).toBeDefined()
    })
    it('should return a data with user name and token', async () => {
      signInUseCaseMock.execute.mockResolvedValue({
        accessToken: 'SOME_TOKEN',
        userName: 'John Due',
      })

      const result = await controller.signIn(VALID_LOGIN_USER_DTO)

      expect(result).toBeDefined()
      expect(result).toHaveProperty('message')
      expect(result.data).toBeDefined()
      expect(result.data).toHaveProperty('accessToken')
      expect(result.data).toHaveProperty('userName')
    })

    it('should throw a error if use a invalid email', async () => {
      const invalidInput = { ...VALID_LOGIN_USER_DTO, email: 'not-valid-email' }
      signInUseCaseMock.execute.mockRejectedValueOnce(
        new InvalidEmailFormatError()
      )

      await expect(controller.signIn(invalidInput)).rejects.toThrow(
        InvalidEmailFormatError
      )

      expect(signInUseCaseMock.execute).toHaveBeenCalledTimes(1)
    })

    it('should throw a InvalidCredential error if the user does not exists', async () => {
      const invalidInput = { ...VALID_LOGIN_USER_DTO, email: 'not-valid-email' }
      signInUseCaseMock.execute.mockRejectedValueOnce(new InvalidCredential())

      await expect(controller.signIn(invalidInput)).rejects.toThrow(
        InvalidCredential
      )

      expect(signInUseCaseMock.execute).toHaveBeenCalledTimes(1)
    })

    it('should throw a UserIsNotActive error if the user does not active', async () => {
      const invalidInput = { ...VALID_LOGIN_USER_DTO, email: 'not-valid-email' }
      signInUseCaseMock.execute.mockRejectedValueOnce(new UserIsNotActive())

      await expect(controller.signIn(invalidInput)).rejects.toThrow(
        UserIsNotActive
      )

      expect(signInUseCaseMock.execute).toHaveBeenCalledTimes(1)
    })

    it('should throw a InvalidCredential error if gives a wrong password', async () => {
      const invalidInput = {
        ...VALID_LOGIN_USER_DTO,
        password: 'wrong-password',
      }
      signInUseCaseMock.execute.mockRejectedValueOnce(new InvalidCredential())

      await expect(controller.signIn(invalidInput)).rejects.toThrow(
        InvalidCredential
      )

      expect(signInUseCaseMock.execute).toHaveBeenCalledTimes(1)
    })
  })

  describe('requestRecoverPasswordToken', () => {
    it('should be defined', () => {
      expect(controller).toBeDefined()
      expect(controller.requestRecoverPasswordToken).toBeDefined()
    })

    it('should return successful message if the token was created', async () => {
      const email = 'test@test.com'
      const result = await controller.requestRecoverPasswordToken({ email })

      expect(result).toBeDefined()
      expect(result).toHaveProperty('message')
      expect(result.data).toBeDefined()
      expect(result.data?.sent).toBe(true)
      expect(result.message).toBe('Sent token to email')
      expect(requestRecoverPasswordTokenUseCaseMock.execute).toHaveBeenCalled()
      expect(
        requestRecoverPasswordTokenUseCaseMock.execute
      ).toHaveBeenCalledWith({ email })
    })

    it('should throw InvalidEmailFormatError if pass invalid email', async () => {
      const invalidData = { email: 'invalid-email' }

      requestRecoverPasswordTokenUseCaseMock.execute.mockRejectedValueOnce(
        new InvalidEmailFormatError()
      )

      await expect(
        controller.requestRecoverPasswordToken(invalidData)
      ).rejects.toThrow(InvalidEmailFormatError)

      expect(
        requestRecoverPasswordTokenUseCaseMock.execute
      ).toHaveBeenCalledTimes(1)
    })

    it('should throw UserNotFound error if pass a unexistence email', async () => {
      const invalidData = { email: 'test1@test.com' }

      requestRecoverPasswordTokenUseCaseMock.execute.mockRejectedValueOnce(
        new UserNotFound('User not found')
      )

      await expect(
        controller.requestRecoverPasswordToken(invalidData)
      ).rejects.toThrow(UserNotFound)

      expect(
        requestRecoverPasswordTokenUseCaseMock.execute
      ).toHaveBeenCalledTimes(1)
    })
  })

  describe('updatePassword', () => {
    it('should be defined', () => {
      expect(controller).toBeDefined()
      expect(controller.updatePassword).toBeDefined()
    })

    it('should return true, if the password was updated', async () => {
      updatePasswordUseCaseMock.execute.mockResolvedValue(true)

      const result = await controller.updatePassword(VALID_INPUT)

      expect(result).toBeDefined()
      expect(result).toHaveProperty('message')
      expect(result.data).toBeDefined()
      expect(result.data?.updated).toBe(true)
      expect(result.data).toHaveProperty('updated')
      expect(result.message).toBe('Password updated')
    })

    it('should return false, if the password isnt udpated', async () => {
      const invalidData = { ...VALID_INPUT, email: 'fake-email@test.com' }

      updatePasswordUseCaseMock.execute.mockResolvedValue(false)

      const result = await controller.updatePassword(invalidData)

      expect(result).toBeDefined()
      expect(result).toHaveProperty('message')
      expect(result.data).toBeDefined()
      expect(result.data?.updated).toBe(false)
      expect(result.data).toHaveProperty('updated')
      expect(result.message).toBe('Password not updated')
    })

    it('should throw InvalidEmailFormatError if pass invalid email', async () => {
      const invalidData = { ...VALID_INPUT, email: 'invalid-email' }

      updatePasswordUseCaseMock.execute.mockRejectedValueOnce(
        new InvalidEmailFormatError()
      )

      await expect(
        updatePasswordUseCaseMock.execute(invalidData)
      ).rejects.toThrow(InvalidEmailFormatError)

      expect(updatePasswordUseCaseMock.execute).toHaveBeenCalledTimes(1)
    })

    it('should throw InvalidPasswordError if pass invalid password', async () => {
      const invalidData = { ...VALID_INPUT, password: '123' }

      updatePasswordUseCaseMock.execute.mockRejectedValueOnce(
        new InvalidPasswordError('Invalid password')
      )

      await expect(
        updatePasswordUseCaseMock.execute(invalidData)
      ).rejects.toThrow(InvalidPasswordError)

      expect(updatePasswordUseCaseMock.execute).toHaveBeenCalledTimes(1)
    })

    it('should throw InvalidPasswordError if pass invalid confirm password', async () => {
      const invalidData = { ...VALID_INPUT, confirmPassword: '123' }

      updatePasswordUseCaseMock.execute.mockRejectedValueOnce(
        new InvalidPasswordError('Invalid password')
      )

      await expect(
        updatePasswordUseCaseMock.execute(invalidData)
      ).rejects.toThrow(InvalidPasswordError)

      expect(updatePasswordUseCaseMock.execute).toHaveBeenCalledTimes(1)
    })

    it('should throw NoMatchPasswordError if the password dont match with confirmPassword', async () => {
      const invalidData = {
        ...VALID_INPUT,
        confirmPassword: 'Str0ngP@assw0rd!',
      }

      updatePasswordUseCaseMock.execute.mockRejectedValueOnce(
        new NoMatchPasswordError()
      )

      await expect(
        updatePasswordUseCaseMock.execute(invalidData)
      ).rejects.toThrow(NoMatchPasswordError)

      expect(updatePasswordUseCaseMock.execute).toHaveBeenCalledTimes(1)
    })

    it('should throw InvalidCredential when user is not found', async () => {
      updatePasswordUseCaseMock.execute.mockRejectedValueOnce(
        new UserNotFound('User not found')
      )
      await expect(
        updatePasswordUseCaseMock.execute(VALID_INPUT)
      ).rejects.toThrow(UserNotFound)

      expect(updatePasswordUseCaseMock.execute).toHaveBeenCalledTimes(1)
    })

    it('should throw ExpiredTokenError if the time expired', async () => {
      updatePasswordUseCaseMock.execute.mockRejectedValueOnce(
        new ExpiredToken()
      )
      await expect(
        updatePasswordUseCaseMock.execute(VALID_INPUT)
      ).rejects.toThrow(ExpiredToken)

      expect(updatePasswordUseCaseMock.execute).toHaveBeenCalledTimes(1)
    })
  })
})
