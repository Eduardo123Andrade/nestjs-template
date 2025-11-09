import { plainToInstance } from 'class-transformer'
import { validate } from 'class-validator'
import { ActiveUserDto } from 'src/auth/presentation/dtos'

const VALID_INPUT = {
  token: '1234567',
  userId: '0199d4ed-872c-7202-84f6-ffc15d472a91',
}
describe('ActiveUserDto', () => {
  it('should pass validation with a complete and valid payload', async () => {
    const dtoInstance = plainToInstance(ActiveUserDto, VALID_INPUT)

    const errors = await validate(dtoInstance, { skipMissingProperties: false })

    expect(errors.length).toBe(0)
  })

  describe('token validation', () => {
    it('should throw a error if the token is not given', async () => {
      const dtoInstance = plainToInstance(ActiveUserDto, {
        ...VALID_INPUT,
        token: undefined,
      })

      const errors = await validate(dtoInstance)
      expect(errors.length).toBe(1)
    })

    it('should throw a error if the token is empty', async () => {
      const dtoInstance = plainToInstance(ActiveUserDto, {
        ...VALID_INPUT,
        token: '',
      })

      const errors = await validate(dtoInstance)
      expect(errors.length).toBe(1)
    })

    it('should throw a error if the token dont have 6 digits', async () => {
      const dtoInstance = plainToInstance(ActiveUserDto, {
        ...VALID_INPUT,
        token: '12345',
      })

      const errors = await validate(dtoInstance)
      expect(errors.length).toBe(1)
    })
  })

  describe('userId validation', () => {
    it('should throw a error if the userId is not given', async () => {
      const dtoInstance = plainToInstance(ActiveUserDto, {
        ...VALID_INPUT,
        userId: undefined,
      })

      const errors = await validate(dtoInstance)
      expect(errors.length).toBe(1)
    })

    it('should throw a error if the userId is empty', async () => {
      const dtoInstance = plainToInstance(ActiveUserDto, {
        ...VALID_INPUT,
        userId: '',
      })

      const errors = await validate(dtoInstance)
      expect(errors.length).toBe(1)
    })

    it('should throw a error if the userId is not a uuid v7', async () => {
      const dtoInstance = plainToInstance(ActiveUserDto, {
        ...VALID_INPUT,
        userId: '612d3b3a-78c0-41b1-b2ec-2b645b973a6d',
      })

      const errors = await validate(dtoInstance)
      expect(errors.length).toBe(1)
    })

    it('should throw a error if the userId is not a valid uuid', async () => {
      const dtoInstance = plainToInstance(ActiveUserDto, {
        ...VALID_INPUT,
        userId: 'invalid-uuid',
      })

      const errors = await validate(dtoInstance)
      expect(errors.length).toBe(1)
    })
  })
})
