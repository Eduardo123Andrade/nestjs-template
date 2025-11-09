import { plainToClass } from 'class-transformer'
import { validate } from 'class-validator'
import { IsCPF } from 'src/auth/presentation/validators'

class TestClass {
  @IsCPF()
  cpf: string
}

describe('IsCPF Validator', () => {
  it('should be defined', () => {
    expect(IsCPF).toBeDefined()
  })

  describe('Valid CPFs', () => {
    it('should validate a valid CPF without formatting', async () => {
      const testObj = plainToClass(TestClass, { cpf: '11144477735' })
      const errors = await validate(testObj)
      expect(errors).toHaveLength(0)
    })

    it('should validate a valid CPF with dots and hyphens', async () => {
      const testObj = plainToClass(TestClass, { cpf: '111.444.777-35' })
      const errors = await validate(testObj)
      expect(errors).toHaveLength(0)
    })

    it('should validate another valid CPF', async () => {
      const testObj = plainToClass(TestClass, { cpf: '12345678909' })
      const errors = await validate(testObj)
      expect(errors).toHaveLength(0)
    })
  })

  describe('Invalid CPFs', () => {
    it('should not validate CPF with all same digits', async () => {
      const testObj = plainToClass(TestClass, { cpf: '11111111111' })
      const errors = await validate(testObj)
      expect(errors).toHaveLength(1)
      expect(errors[0].constraints).toHaveProperty('isCPF')
      expect(errors[0].constraints?.isCPF).toBe(
        'CPF must be a valid Brazilian CPF'
      )
    })

    it('should not validate CPF with incorrect length', async () => {
      const testObj = plainToClass(TestClass, { cpf: '123' })
      const errors = await validate(testObj)
      expect(errors).toHaveLength(1)
      expect(errors[0].constraints).toHaveProperty('isCPF')
    })

    it('should not validate CPF with invalid check digits', async () => {
      const testObj = plainToClass(TestClass, { cpf: '11144477736' })
      const errors = await validate(testObj)
      expect(errors).toHaveLength(1)
      expect(errors[0].constraints).toHaveProperty('isCPF')
    })

    it('should not validate empty string', async () => {
      const testObj = plainToClass(TestClass, { cpf: '' })
      const errors = await validate(testObj)
      expect(errors).toHaveLength(1)
      expect(errors[0].constraints).toHaveProperty('isCPF')
    })

    it('should not validate CPF with letters', async () => {
      const testObj = plainToClass(TestClass, { cpf: '1114447773a' })
      const errors = await validate(testObj)
      expect(errors).toHaveLength(1)
      expect(errors[0].constraints).toHaveProperty('isCPF')
    })
  })

  describe('Custom error messages', () => {
    it('should use custom error message when provided', async () => {
      class CustomMessageClass {
        @IsCPF({ message: 'CPF inválido' })
        cpf: string
      }

      const testObj = plainToClass(CustomMessageClass, { cpf: '11111111111' })
      const errors = await validate(testObj)
      expect(errors).toHaveLength(1)
      expect(errors[0].constraints?.isCPF).toBe('CPF inválido')
    })
  })
})
