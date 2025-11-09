import { EventEmitter2 } from '@nestjs/event-emitter'
import { Test, TestingModule } from '@nestjs/testing'
import { SignUpUseCase } from 'src/auth/application/use-cases/sign-up/sign-up.use-case'
import { User } from 'src/auth/domain/entities'
import {
  AUTH_REPOSITORY_TOKEN,
  HASH_PASSWORD_TOKEN,
} from 'src/auth/domain/interfaces'
import { InvalidPasswordError, UserAlreadyExists } from 'src/shared/errors'

const FAKE_HASH_PREFIX = 'TEST_HASH_'
const FAKE_HASH_SUFFIX =
  '123456789123456789123456789123456789123456789123456789'

const mockAuthRepo = {
  save: jest.fn().mockResolvedValue(undefined),
  // O mock de busca é crucial para testar a duplicidade:
  findUserByEmail: jest.fn(),
}
const mockHashService = {
  hash: jest.fn(
    async (value) =>
      new Promise((resolve) =>
        resolve(`${FAKE_HASH_PREFIX}${value}${FAKE_HASH_SUFFIX}`)
      )
  ),
  compare: jest.fn(),
}

const eventEmitterMock = {
  emit: jest.fn(),
}

const RAW_INPUT = {
  email: 'test@user.com',
  password: 'StrongP@ss123',
  name: 'Test',
  cpf: '11144477735',
  phone: '999999999',
  birthday: new Date('2000-01-01'),
}
describe('SignUpUseCase', () => {
  let signUpUseCase: SignUpUseCase

  beforeEach(async () => {
    jest.clearAllMocks()

    mockAuthRepo.findUserByEmail.mockResolvedValue(null)

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SignUpUseCase,
        { provide: AUTH_REPOSITORY_TOKEN, useValue: mockAuthRepo },
        { provide: HASH_PASSWORD_TOKEN, useValue: mockHashService },
        { provide: EventEmitter2, useValue: eventEmitterMock },
      ],
    }).compile()

    signUpUseCase = module.get<SignUpUseCase>(SignUpUseCase)
  })

  it('should be defined', () => {
    expect(signUpUseCase).toBeDefined()
  })

  it('should create a user', async () => {
    await signUpUseCase.exec(RAW_INPUT)

    expect(mockHashService.hash).toHaveBeenCalledWith(RAW_INPUT.password)
    expect(mockAuthRepo.save).toHaveBeenCalledTimes(1)

    const [firstCall] = mockAuthRepo.save.mock.calls as User[][]
    const [user] = firstCall
    expect(user.status).toBe('INACTIVE')

    expect(eventEmitterMock.emit).toHaveBeenCalled()
  })

  it('should propagate InvalidPasswordError if password complexity fails', async () => {
    const invalidInput = {
      ...RAW_INPUT,
      password: 'weak',
    }

    await expect(signUpUseCase.exec(invalidInput)).rejects.toThrow(
      InvalidPasswordError
    )
    expect(mockHashService.hash).not.toHaveBeenCalled()
    expect(mockAuthRepo.save).not.toHaveBeenCalled()
  })

  it('should throw UserAlreadyExists if a user with the same email already exists', async () => {
    mockAuthRepo.findUserByEmail.mockResolvedValueOnce({
      id: 'existing',
    } as any)

    await expect(signUpUseCase.exec(RAW_INPUT)).rejects.toThrow(
      UserAlreadyExists
    )

    expect(mockHashService.hash).not.toHaveBeenCalled()
    expect(mockAuthRepo.save).not.toHaveBeenCalled()
  })
})
