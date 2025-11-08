import { isOlder } from 'src/auth/utilities'

const MOCK_CURRENT_DATE = new Date('2025-10-04T00:00:00Z') // October 4, 2025

describe('isOlder', () => {
  beforeAll(() => {
    jest.useFakeTimers()
    jest.setSystemTime(MOCK_CURRENT_DATE)
  })

  afterAll(() => {
    jest.useRealTimers()
  })

  it('should return true if the givens date is more than 18 years', () => {
    const birthday = new Date('2007-10-03T00:00:00Z')
    const result = isOlder(birthday)

    expect(result).toBeTruthy()
  })

  it('should return true if the givens month is greater than current month and the difference between years is 18', () => {
    const birthday = new Date('2007-09-03T00:00:00Z')
    const result = isOlder(birthday)

    expect(result).toBeTruthy()
  })

  it('should return true if the person turns 18 today', () => {
    const birthday = new Date('2007-10-04T00:00:00Z')
    const result = isOlder(birthday)

    expect(result).toBeTruthy()
  })

  it('should return false, if the givens date is lower than 18 years', () => {
    const birthday = new Date('2008-10-04T00:00:00Z')
    const result = isOlder(birthday)

    expect(result).toBeFalsy()
  })

  it('should return false if the givens month is bigger than current month and the difference between years is 18', () => {
    const birthday = new Date('2007-11-03T00:00:00Z')
    const result = isOlder(birthday)

    expect(result).toBeFalsy()
  })

  it('should return false if the givens month is equal than current month, the difference between years is 18 and the givens date is bigger than current date', () => {
    const birthday = new Date('2007-10-05T00:00:00Z')
    const result = isOlder(birthday)

    expect(result).toBeFalsy()
  })
})
