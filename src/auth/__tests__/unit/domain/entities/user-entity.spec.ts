import { User } from 'src/auth/domain/entities'
import { CpfVo, EmailVo, PasswordVo } from 'src/auth/domain/value-objects'
import { CreateUserPayload } from 'src/auth/types'
import { isValidUuidV7 } from 'src/shared/utilities'
import { UserStatusEnum } from './../../../../utilities/enums/user-status.enum'
import { createMockUserEntity } from 'src/auth/__tests__/data'
import { UserIsNotActive } from 'src/auth/errors'

const hashPasswordServiceMock = {
  compare: jest.fn().mockResolvedValue(true),
  hash: jest.fn(),
}

const emailVO = EmailVo.create('test@user.com')
const passwordVO = PasswordVo.create('StrongP@ssw0rd!')
const cpfVO = CpfVo.create('11144477735')

const validPayload: CreateUserPayload = {
  email: emailVO,
  password: passwordVO,
  name: 'John',
  cpf: cpfVO,
  phone: '1234567890',
  birthday: new Date('1990-01-01'),
}
describe('User Entity', () => {
  afterEach(() => {
    jest.clearAllMocks()
  })

  it('should create a valid user', () => {
    const user = User.create(validPayload)

    const isValidUuid = isValidUuidV7(user.id)
    expect(user).toBeDefined()
    expect(user.id).toBeDefined()
    expect(isValidUuid).toBeTruthy()
    expect(user.email).toBe(emailVO)

    expect(user.status).toBe(UserStatusEnum.INACTIVE)
  })

  it('should reconstitute User from persisted data (fromPersisted)', () => {
    const persistedData = {
      ...validPayload,
      id: 'fake-uuid-123', // ID já existente
      status: UserStatusEnum.ACTIVE, // Status já existente
    }

    const user = User.fromPersisted(persistedData)

    expect(user.id).toBe('fake-uuid-123')
    expect(user.status).toBe(UserStatusEnum.ACTIVE)
  })

  describe('isInactive', () => {
    it('should return true if the user is active', () => {
      const user = createMockUserEntity()

      user.activeUser()

      expect(user).toBeDefined()
      expect(user.ensureIsActive()).toBeTruthy()
    })

    it('should throw a error it the user is not inactive', () => {
      const user = createMockUserEntity()
      expect(user).toBeDefined()
      expect(() => user.ensureIsActive()).toThrow(UserIsNotActive)
    })
  })

  describe('activeUser', () => {
    it('should define the status to "ACTIVE"', () => {
      const user = createMockUserEntity()

      expect(user).toBeDefined()
      expect(user.status).toBe(UserStatusEnum.INACTIVE)

      user.activeUser()

      expect(user.status).toBe(UserStatusEnum.ACTIVE)
    })
  })

  describe('validatePassword', () => {
    it('should be defined', () => {
      const user = createMockUserEntity()
      expect(user.validatePassword).toBeDefined()
    })

    it('should return true, if the plainPassword is valid', async () => {
      const user = createMockUserEntity()
      const isValid = await user.validatePassword(
        'StrongP@ss0wrd!',
        hashPasswordServiceMock
      )

      expect(hashPasswordServiceMock.compare).toHaveBeenCalled()
      expect(hashPasswordServiceMock.compare).toHaveBeenCalledWith(
        user.password.value,
        'StrongP@ss0wrd!'
      )
      expect(isValid).toBeTruthy()
    })

    it('should return false, if the plainPassword is not valid', async () => {
      hashPasswordServiceMock.compare.mockResolvedValue(false)
      const user = createMockUserEntity()
      const isValid = await user.validatePassword(
        'fake-password',
        hashPasswordServiceMock
      )

      expect(hashPasswordServiceMock.compare).toHaveBeenCalled()
      expect(hashPasswordServiceMock.compare).toHaveBeenCalledWith(
        user.password.value,
        'fake-password'
      )
      expect(isValid).toBeFalsy()
    })
  })
})
