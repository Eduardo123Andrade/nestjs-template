import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { UpdatePasswordDTO } from 'src/auth/presentation/dtos'

const VALID_INPUT = {
  email: 'test@test.com',
  token: 'SAME_TOKEN',
  password: 'StrongP@assw0rd!',
  confirmPassword: 'StrongP@assw0rd!',
}

const INVALID_PASSWORD = '123'
const INVALID_EMAIL = 'invalid-email-no-at'

describe('UpdatePasswordDTO', () => {
  it('should pass validation with a complete and valid payload', async () => {
    const dtoInstance = plainToInstance(UpdatePasswordDTO, VALID_INPUT)

    const errors = await validate(dtoInstance)
    expect(errors.length).toBe(0)
  })

  it('should fail validation if email format is invalid', async () => {
    const invalidInput = { ...VALID_INPUT, email: INVALID_EMAIL }
    const dtoInstance = plainToInstance(UpdatePasswordDTO, invalidInput)

    const errors = await validate(dtoInstance)

    expect(errors.length).toBeGreaterThan(0)

    expect(
      errors.some((e) => e.property === 'email' && e.constraints?.isEmail)
    ).toBe(true)
  })

  it('should fail validation if password complexity is not met (MinLength/Regex)', async () => {
    const invalidInput = { ...VALID_INPUT, password: INVALID_PASSWORD } // Senha '123'
    const dtoInstance = plainToInstance(UpdatePasswordDTO, invalidInput)

    const errors = await validate(dtoInstance)

    expect(errors.length).toBeGreaterThan(0)
    expect(
      errors.some((e) => e.property === 'password' && e.constraints?.matches)
    ).toBe(true)
  })

  it('should fail validation if confirmPassword complexity is not met (MinLength/Regex)', async () => {
    const invalidInput = { ...VALID_INPUT, confirmPassword: INVALID_PASSWORD }
    const dtoInstance = plainToInstance(UpdatePasswordDTO, invalidInput)

    const errors = await validate(dtoInstance)

    expect(errors.length).toBeGreaterThan(0)
    expect(
      errors.some(
        (e) => e.property === 'confirmPassword' && e.constraints?.matches
      )
    ).toBe(true)
  })

  it('should fail validation if token is not a string', async () => {
    const invalidInput = { ...VALID_INPUT, token: 123 }
    const dtoInstance = plainToInstance(UpdatePasswordDTO, invalidInput)

    const errors = await validate(dtoInstance)

    expect(errors.length).toBeGreaterThan(0)
    expect(
      errors.some((e) => e.property === 'token' && e.constraints?.isString)
    ).toBe(true)
  })
})
