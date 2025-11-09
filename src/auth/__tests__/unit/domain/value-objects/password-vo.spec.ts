import { IHashPassword } from 'src/auth/domain/interfaces/hash-password.interface'
import { PasswordVo } from 'src/auth/domain/value-objects'
import { InvalidPasswordError } from 'src/shared/errors'

const FAKE_HASH_PREFIX = 'TEST_HASH_'
const FAKE_HASH_SUFFIX =
  '123456789123456789123456789123456789123456789123456789'

const mockHashService: IHashPassword = {
  hash: jest.fn(
    async (value) =>
      new Promise((resolve) =>
        resolve(`${FAKE_HASH_PREFIX}${value}${FAKE_HASH_SUFFIX}`)
      )
  ),
  compare: jest.fn(
    async (hashed, plain) =>
      new Promise((resolve) => resolve(hashed.includes(plain)))
  ),
}

describe('PasswordVo Unit Tests', () => {
  describe('PasswordVo.create', () => {
    it('should create a PasswordVo with a valid password', () => {
      const password = 'StrongP@ssw0rd!'
      const passwordVo = PasswordVo.create(password)
      expect(passwordVo).toBeDefined()
      expect(passwordVo.value).toBe(password)
    })

    it('should throw an error for a password that is too short', () => {
      const shortPassword = 'Short1!'
      expect(() => PasswordVo.create(shortPassword)).toThrow(
        InvalidPasswordError
      )
      expect(() => PasswordVo.create(shortPassword)).toThrow(
        'Password must be between 8 and 64 characters long'
      )
    })

    it('should throw an error for a password missing an uppercase letter', () => {
      const noUppercase = 'nouppercase1!'
      expect(() => PasswordVo.create(noUppercase)).toThrow(InvalidPasswordError)
      expect(() => PasswordVo.create(noUppercase)).toThrow(
        'Password must contain at least one uppercase letter'
      )
    })
    it('should throw an error for a password missing a lowercase letter', () => {
      const noLowercase = 'NOLOWERCASE1!'
      expect(() => PasswordVo.create(noLowercase)).toThrow(InvalidPasswordError)
      expect(() => PasswordVo.create(noLowercase)).toThrow(
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
      )
    })
    it('should throw an error for a password missing a number', () => {
      const noNumber = 'NoNumber!'
      expect(() => PasswordVo.create(noNumber)).toThrow(InvalidPasswordError)
      expect(() => PasswordVo.create(noNumber)).toThrow(
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
      )
    })

    it('should throw an error for a password missing a special character', () => {
      const noSpecialChar = 'NoSpecialChar1'
      expect(() => PasswordVo.create(noSpecialChar)).toThrow(
        InvalidPasswordError
      )
      expect(() => PasswordVo.create(noSpecialChar)).toThrow(
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
      )
    })

    it('should throw an error for a password that is too long', () => {
      const longPassword = 'A'.repeat(65) + '1!'
      expect(() => PasswordVo.create(longPassword)).toThrow(
        InvalidPasswordError
      )
      expect(() => PasswordVo.create(longPassword)).toThrow(
        'Password must be between 8 and 64 characters long'
      )
    })
  })

  describe('PasswordVo.fromHash', () => {
    it('should create a PasswordVo with a valid password', () => {
      // const password = 'StrongP@ssw0rd!'
      const password =
        '$2b$10$QEkN..hgWEfTnogzndkcpuZV6VwuTNnyz6DSyxKjNREvpvR.Wa6CK'
      const passwordVo = PasswordVo.fromHash(password)
      expect(passwordVo).toBeDefined()
      expect(passwordVo.value).toBe(password)
    })
  })

  describe('PasswordVo.hash', () => {
    it('should return a hashedPassword', async () => {
      const plainPassword = 'StrongP@ssw0rd!'
      const passwordVo = PasswordVo.create(plainPassword)
      const hashedPasswordVo = await passwordVo.hash(mockHashService)

      expect(mockHashService.hash).toHaveBeenCalledWith(plainPassword)
      expect(hashedPasswordVo.value).toBe(
        `${FAKE_HASH_PREFIX}${plainPassword}${FAKE_HASH_SUFFIX}`
      )
    })
  })

  describe('PasswordVo.compare', () => {
    it('should delegate comparison to the IHashPassword service', async () => {
      const plainTextAttempt = 'plain_text_attempt'
      const storedHash = `${FAKE_HASH_PREFIX}${plainTextAttempt}${FAKE_HASH_SUFFIX}`
      const storedVO = PasswordVo.fromHash(storedHash)

      const result = await storedVO.compare(plainTextAttempt, mockHashService)

      expect(mockHashService.compare).toHaveBeenCalledWith(
        storedHash,
        plainTextAttempt
      )

      expect(result).toBeTruthy()
    })
  })
})
