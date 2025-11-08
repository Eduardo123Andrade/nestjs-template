import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { LoginUserDTO } from 'src/auth/presentation/dtos'

const VALID_INPUT: LoginUserDTO = {
  email: 'test@test.com',
  password: 'StrongP@ssw0rd!',
}

describe('LoginUserDTO', () => {
  it('should pass validation with a complete and valid payload', async () => {
    const dtoInstance = plainToInstance(LoginUserDTO, VALID_INPUT)

    const errors = await validate(dtoInstance)

    expect(errors.length).toBe(0)
  })

  describe('email validation', () => {
    it('should throw a error if the token is not given', async () => {
      const dtoInstance = plainToInstance(LoginUserDTO, {
        ...VALID_INPUT,
        email: undefined,
      })

      const errors = await validate(dtoInstance)
      expect(errors.length).toBe(1)
    })

    it('should throw a error if the token is empty', async () => {
      const dtoInstance = plainToInstance(LoginUserDTO, {
        ...VALID_INPUT,
        email: '',
      })

      const errors = await validate(dtoInstance)
      expect(errors.length).toBe(1)
    })

    it('should throw a error if the token dont have 6 digits', async () => {
      const dtoInstance = plainToInstance(LoginUserDTO, {
        ...VALID_INPUT,
        email: 'test',
      })

      const errors = await validate(dtoInstance)
      expect(errors.length).toBe(1)
    })
  })

  describe('password validation', () => {
    it('should throw a error if the token is not given', async () => {
      const dtoInstance = plainToInstance(LoginUserDTO, {
        ...VALID_INPUT,
        password: undefined,
      })

      const errors = await validate(dtoInstance)
      expect(errors.length).toBe(1)
    })

    it('should throw a error if the token is empty', async () => {
      const dtoInstance = plainToInstance(LoginUserDTO, {
        ...VALID_INPUT,
        password: '',
      })

      const errors = await validate(dtoInstance)
      expect(errors.length).toBe(1)
    })
  })
})
