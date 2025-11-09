import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { ResendTokenRequestDto } from 'src/auth/presentation/dtos/resend-active-user-token.dto'

const ROW_DATA = { email: 'test@test.com' }

describe('ResendActiveUserTokenDto Validation Tests (Presentation Layer)', () => {
  it('should pass validation with a valid email', async () => {
    const dtoInstance = plainToInstance(ResendTokenRequestDto, ROW_DATA)

    const errors = await validate(dtoInstance)
    // O array de erros deve estar vazio
    expect(errors.length).toBe(0)
  })

  it('should fail validation if email format is invalid', async () => {
    const invalidData = { ...ROW_DATA, email: 'invalid-email' }
    const dtoInstance = plainToInstance(ResendTokenRequestDto, invalidData)

    const errors = await validate(dtoInstance)

    expect(errors.length).toBeGreaterThan(0)

    expect(
      errors.some((e) => e.property === 'email' && e.constraints?.isEmail)
    ).toBe(true)
  })
})
