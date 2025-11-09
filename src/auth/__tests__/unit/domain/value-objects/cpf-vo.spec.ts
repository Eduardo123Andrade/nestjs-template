import { CpfVo } from 'src/auth/domain/value-objects'
import { InvalidCpfError } from 'src/shared/errors'

describe('CpfVo Unit Tests', () => {
  describe('CpfVo.create', () => {
    it('should create a CpfVo with a valid CPF without formatting', () => {
      const cpf = '11144477735'
      const cpfVo = CpfVo.create(cpf)
      expect(cpfVo).toBeDefined()
      expect(cpfVo.value).toBe('11144477735')
    })

    it('should create a CpfVo with a valid CPF with dots and hyphens', () => {
      const cpf = '111.444.777-35'
      const cpfVo = CpfVo.create(cpf)
      expect(cpfVo).toBeDefined()
      // Should store without formatting
      expect(cpfVo.value).toBe('11144477735')
    })

    it('should create a CpfVo with another valid CPF', () => {
      const cpf = '12345678909'
      const cpfVo = CpfVo.create(cpf)
      expect(cpfVo).toBeDefined()
      expect(cpfVo.value).toBe('12345678909')
    })

    it('should throw an error for CPF with all same digits', () => {
      const invalidCpf = '11111111111'
      expect(() => CpfVo.create(invalidCpf)).toThrow(InvalidCpfError)
      expect(() => CpfVo.create(invalidCpf)).toThrow('Invalid CPF format')
    })

    it('should throw an error for CPF with incorrect length', () => {
      const invalidCpf = '123'
      expect(() => CpfVo.create(invalidCpf)).toThrow(InvalidCpfError)
      expect(() => CpfVo.create(invalidCpf)).toThrow('Invalid CPF format')
    })

    it('should throw an error for CPF with invalid check digits', () => {
      const invalidCpf = '11144477736'
      expect(() => CpfVo.create(invalidCpf)).toThrow(InvalidCpfError)
      expect(() => CpfVo.create(invalidCpf)).toThrow('Invalid CPF format')
    })

    it('should throw an error for empty string', () => {
      const invalidCpf = ''
      expect(() => CpfVo.create(invalidCpf)).toThrow(InvalidCpfError)
      expect(() => CpfVo.create(invalidCpf)).toThrow('Invalid CPF format')
    })

    it('should throw an error for CPF with letters', () => {
      const invalidCpf = '1114447773a'
      expect(() => CpfVo.create(invalidCpf)).toThrow(InvalidCpfError)
      expect(() => CpfVo.create(invalidCpf)).toThrow('Invalid CPF format')
    })
  })

  describe('CpfVo.fromPersistence', () => {
    it('should create a CpfVo from persistence with a valid CPF', () => {
      const cpf = '11144477735'
      const cpfVo = CpfVo.fromPersistence(cpf)
      expect(cpfVo).toBeDefined()
      expect(cpfVo.value).toBe(cpf)
    })

    it('should create a CpfVo from persistence without validation', () => {
      // fromPersistence should not validate, just create the instance
      const cpf = '11111111111'
      const cpfVo = CpfVo.fromPersistence(cpf)
      expect(cpfVo).toBeDefined()
      expect(cpfVo.value).toBe(cpf)
    })
  })

  describe('CpfVo.formatted', () => {
    it('should return formatted CPF with dots and hyphens', () => {
      const cpf = '11144477735'
      const cpfVo = CpfVo.create(cpf)
      expect(cpfVo.formatted).toBe('111.444.777-35')
    })

    it('should format CPF even when created with formatting', () => {
      const cpf = '111.444.777-35'
      const cpfVo = CpfVo.create(cpf)
      expect(cpfVo.formatted).toBe('111.444.777-35')
    })

    it('should format another valid CPF correctly', () => {
      const cpf = '12345678909'
      const cpfVo = CpfVo.create(cpf)
      expect(cpfVo.formatted).toBe('123.456.789-09')
    })
  })
})
