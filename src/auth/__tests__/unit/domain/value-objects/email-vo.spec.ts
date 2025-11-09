import { EmailVo } from 'src/auth/domain/value-objects'
import { InvalidEmailFormatError } from 'src/shared/errors'

describe('EmailVo Unit Tests', () => {
  describe('PasswordVo.create', () => {
    it('should create an EmailVo with a valid email', () => {
      const email = 'test@test.com'
      const emailVo = EmailVo.create(email)
      expect(emailVo).toBeDefined()
      expect(emailVo.value).toBe(email)
    })

    it('should throw an error for an invalid email', () => {
      const invalidEmail = 'invalid-email'
      expect(() => EmailVo.create(invalidEmail)).toThrow(
        InvalidEmailFormatError
      )
      expect(() => EmailVo.create(invalidEmail)).toThrow('Invalid email format')
    })
  })

  describe('EmailVo.fromHash', () => {
    it('should create a EmailVo with a valid password', () => {
      const password = 'StrongP@ssw0rd!'
      const emailVo = EmailVo.fromPersistence(password)
      expect(emailVo).toBeDefined()
      expect(emailVo.value).toBe(password)
    })
  })
})
