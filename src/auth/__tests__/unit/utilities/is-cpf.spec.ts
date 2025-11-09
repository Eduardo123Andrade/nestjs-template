import { isCPF } from 'src/auth/utilities'

describe('isCPF', () => {
  it('should be defined', () => {
    expect(isCPF).toBeDefined()
  })

  describe('Valid CPFs', () => {
    it('should return true for valid CPF without formatting', () => {
      expect(isCPF('11144477735')).toBe(true)
      expect(isCPF('12345678909')).toBe(true)
      expect(isCPF('52998224725')).toBe(true)
    })

    it('should return true for valid CPF with dots and hyphens', () => {
      expect(isCPF('111.444.777-35')).toBe(true)
      expect(isCPF('123.456.789-09')).toBe(true)
      expect(isCPF('529.982.247-25')).toBe(true)
    })

    it('should return true for valid CPF with mixed formatting', () => {
      expect(isCPF('111.44477735')).toBe(true)
      expect(isCPF('111444777-35')).toBe(true)
    })
  })

  describe('Invalid CPFs', () => {
    it('should return false for CPF with all same digits', () => {
      expect(isCPF('00000000000')).toBe(false)
      expect(isCPF('11111111111')).toBe(false)
      expect(isCPF('22222222222')).toBe(false)
      expect(isCPF('33333333333')).toBe(false)
      expect(isCPF('44444444444')).toBe(false)
      expect(isCPF('55555555555')).toBe(false)
      expect(isCPF('66666666666')).toBe(false)
      expect(isCPF('77777777777')).toBe(false)
      expect(isCPF('88888888888')).toBe(false)
      expect(isCPF('99999999999')).toBe(false)
    })

    it('should return false for CPF with incorrect length', () => {
      expect(isCPF('123')).toBe(false)
      expect(isCPF('1234567890')).toBe(false)
      expect(isCPF('123456789012')).toBe(false)
      expect(isCPF('')).toBe(false)
    })

    it('should return false for CPF with invalid check digits', () => {
      expect(isCPF('11144477736')).toBe(false)
      expect(isCPF('12345678900')).toBe(false)
      expect(isCPF('52998224726')).toBe(false)
    })

    it('should return false for null, undefined or non-string values', () => {
      expect(isCPF(null as any)).toBe(false)
      expect(isCPF(undefined as any)).toBe(false)
      expect(isCPF('' as any)).toBe(false)
    })

    it('should return false for CPF with letters', () => {
      expect(isCPF('1114447773a')).toBe(false)
      expect(isCPF('abcdefghijk')).toBe(false)
    })
  })
})
