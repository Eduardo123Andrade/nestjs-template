import { Test } from '@nestjs/testing'
import { BcryptHashPassword } from 'src/auth/infrastructure/services/bcrypt-hash-password.service'

describe('BcryptHashPassword', () => {
  let bcryptHashPassword: BcryptHashPassword

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [BcryptHashPassword],
    }).compile()

    bcryptHashPassword = moduleRef.get<BcryptHashPassword>(BcryptHashPassword)
  })

  describe('hash', () => {
    it('should return a hashed password', async () => {
      const plainPassword = '123'
      const hashedPassword = await bcryptHashPassword.hash(plainPassword)

      expect(hashedPassword).toBeDefined()
      expect(hashedPassword).not.toBe(plainPassword)
    })

    it('should return a hashed password in the correct Bcrypt format', async () => {
      const plainPassword = 'password123'
      const hashedPassword = await bcryptHashPassword.hash(plainPassword)

      expect(hashedPassword.length).toBe(60)
      expect(hashedPassword.startsWith('$2')).toBeTruthy()
      expect(hashedPassword).not.toBe(plainPassword)
    })
  })

  describe('compare', () => {
    it('should return a true if the plainPassword is valid for hash password', async () => {
      const plainPassword = '123'
      const hashedPassword = await bcryptHashPassword.hash(plainPassword)

      const isValid = await bcryptHashPassword.compare(
        hashedPassword,
        plainPassword
      )

      expect(isValid).toBeDefined()
      expect(isValid).toBeTruthy()
    })

    it('should return a false if the plainPassword is invalid for hash password', async () => {
      const plainPassword = '123'
      const hashedPassword = await bcryptHashPassword.hash(plainPassword)

      const isValid = await bcryptHashPassword.compare(hashedPassword, 'haha')

      expect(isValid).toBeDefined()
      expect(isValid).toBeFalsy()
    })
  })
})
