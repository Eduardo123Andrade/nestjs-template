import { validate } from 'class-validator'
import { plainToInstance } from 'class-transformer'
import { IsOlder } from 'src/auth/presentation/validators'
import { CreateUserDto } from 'src/auth/presentation/dtos'

const VALID_INPUT = {
  // Idade de 35 anos (mockado para passar no IsOlder)
  birthday: new Date('1990-01-01T00:00:00.000Z').toISOString(),
  email: 'john.doe@valid.com',
  password: 'SecureP@ssw0rd123', // Passa no regex de complexidade
  name: 'John',
  cpf: '11144477735',
  phone: '5511987654321', // Exemplo válido para BR
}

const INVALID_PASSWORD = '123'
const INVALID_EMAIL = 'invalid-email-no-at'

jest.mock('src/auth/presentation/validators/is-older.validator', () => ({
  IsOlder: jest.fn(() => jest.fn()),
}))

describe('CreateUserDto Validation Tests (Presentation Layer)', () => {
  ;(IsOlder as jest.Mock).mockReturnValue(jest.fn())

  it('should pass validation with a complete and valid payload', async () => {
    const dtoInstance = plainToInstance(CreateUserDto, VALID_INPUT)

    const errors = await validate(dtoInstance)
    // O array de erros deve estar vazio
    expect(errors.length).toBe(0)
  })

  it('should fail validation if email format is invalid', async () => {
    const invalidInput = { ...VALID_INPUT, email: INVALID_EMAIL }
    const dtoInstance = plainToInstance(CreateUserDto, invalidInput)

    const errors = await validate(dtoInstance)

    expect(errors.length).toBeGreaterThan(0)

    expect(
      errors.some((e) => e.property === 'email' && e.constraints?.isEmail)
    ).toBe(true)
  })

  it('should fail validation if password complexity is not met (MinLength/Regex)', async () => {
    const invalidInput = { ...VALID_INPUT, password: INVALID_PASSWORD } // Senha '123'
    const dtoInstance = plainToInstance(CreateUserDto, invalidInput)

    const errors = await validate(dtoInstance)

    expect(errors.length).toBeGreaterThan(0)
    expect(
      errors.some((e) => e.property === 'password' && e.constraints?.matches)
    ).toBe(true)
  })

  it('should fail validation if phone number is not valid (IsPhoneNumber)', async () => {
    const invalidInput = { ...VALID_INPUT, phone: '123' } // Telefone muito curto
    const errors = await validate(plainToInstance(CreateUserDto, invalidInput))

    expect(errors.length).toBeGreaterThan(0)
    expect(
      errors.some((e) => e.property === 'phone' && e.constraints?.isPhoneNumber)
    ).toBe(true)
  })

  it('should fail validation if CPF is not valid (IsCPF)', async () => {
    const invalidInput = { ...VALID_INPUT, cpf: '11111111111' } // CPF inválido (todos dígitos iguais)
    const errors = await validate(plainToInstance(CreateUserDto, invalidInput))

    expect(errors.length).toBeGreaterThan(0)
    expect(
      errors.some((e) => e.property === 'cpf' && e.constraints?.isCPF)
    ).toBe(true)
  })
})
