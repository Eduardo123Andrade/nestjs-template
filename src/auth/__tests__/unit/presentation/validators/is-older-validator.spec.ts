import { validate } from 'class-validator'
import { IsOlder } from 'src/auth/presentation/validators'

class TestDto {
  @IsOlder()
  birthday: Date
}
const MOCK_CURRENT_DATE = new Date('2025-10-04T00:00:00Z') // October 4, 2025

describe('IsOlderValidator', () => {
  beforeAll(() => {
    jest.useFakeTimers()
    jest.setSystemTime(MOCK_CURRENT_DATE)
  })

  afterAll(() => {
    jest.useRealTimers()
  })
  describe('should pass', () => {
    it('should pass validation when birthday is 18 years so', async () => {
      const dto = new TestDto()
      dto.birthday = new Date('2007-10-03T00:00:00Z')

      const errors = await validate(dto)

      expect(errors.length).toBe(0)
    })

    it('should pass validation if the givens month is greater than current month and the difference between years is 18', async () => {
      const dto = new TestDto()
      dto.birthday = new Date('2007-09-03T00:00:00Z')
      const errors = await validate(dto)

      expect(errors.length).toBe(0)
    })

    it('should pass validation if the person turns 18 today', async () => {
      const dto = new TestDto()
      dto.birthday = new Date('2007-10-04T00:00:00Z')
      const errors = await validate(dto)

      expect(errors.length).toBe(0)
    })
  })

  describe('should not pass', () => {
    it('should return false, if the givens date is lower than 18 years', async () => {
      const dto = new TestDto()
      dto.birthday = new Date('2008-10-04T00:00:00Z')
      const errors = await validate(dto)

      expect(errors.length).toBe(1)
    })

    it('should return false if the givens month is bigger than current month and the difference between years is 18', async () => {
      const dto = new TestDto()
      dto.birthday = new Date('2007-11-03T00:00:00Z')
      const errors = await validate(dto)

      expect(errors.length).toBe(1)
    })

    it('should return false if the givens month is equal than current month, the difference between years is 18 and the givens date is bigger than current date', async () => {
      const dto = new TestDto()
      dto.birthday = new Date('2007-10-05T00:00:00Z')
      const errors = await validate(dto)

      expect(errors.length).toBe(1)
    })
  })
})
