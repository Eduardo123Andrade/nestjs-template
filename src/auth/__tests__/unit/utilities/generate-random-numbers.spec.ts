import { generateRandomNumber } from 'src/auth/utilities'

describe('generateRandomNumber', () => {
  it('should generate a number with the specified maximum quantity of digits', () => {
    const result = generateRandomNumber(5)
    expect(result).toBeGreaterThanOrEqual(1)
    expect(result).toBeLessThanOrEqual(99999)
  })

  it('should generate a number with the specified quantity of digits', () => {
    const result = generateRandomNumber(5, 5)
    expect(result).toBeGreaterThanOrEqual(10000)
    expect(result).toBeLessThanOrEqual(99999)
  })

  it('should generate a number with the specified minimum quantity of digits', () => {
    const result = generateRandomNumber(5, 3)
    expect(result).toBeGreaterThanOrEqual(100)
    expect(result).toBeLessThanOrEqual(99999)
  })

  it('should return 0 if maxQuantity is less than or equal to 0', () => {
    expect(generateRandomNumber(0)).toBe(0)
    expect(generateRandomNumber(-5)).toBe(0)
  })

  it('should return 0 if minimumQuantity is less than or equal to 0', () => {
    expect(generateRandomNumber(5, 0)).toBe(0)
    expect(generateRandomNumber(5, -3)).toBe(0)
  })

  it('should adjust minimumQuantity if it is greater than maxQuantity', () => {
    const result = generateRandomNumber(3, 5)
    expect(result).toBeGreaterThanOrEqual(100)
    expect(result).toBeLessThanOrEqual(999)
  })
})
