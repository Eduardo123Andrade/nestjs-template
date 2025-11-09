import { NoMatchPasswordError } from 'src/auth/errors'
import { DomainError } from 'src/shared/errors'

describe('NoMatchPasswordError', () => {
  it('should be defined', () => {
    expect(NoMatchPasswordError).toBeDefined()
  })

  it('should create an instance with a default message', () => {
    const error = new NoMatchPasswordError()

    expect(error).toBeInstanceOf(NoMatchPasswordError)
    expect(error).toBeInstanceOf(DomainError)

    expect(error.message).toBe('Password dont match with Confirm Password')
    expect(error.name).toBe('NoMatchPasswordError')
  })
})
