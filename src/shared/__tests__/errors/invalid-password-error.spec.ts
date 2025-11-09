import { DomainError, InvalidPasswordError } from 'src/shared/errors'

describe('InvalidPasswordError', () => {
  const message = 'Error message.'

  it('should inherit correctly from DomainError', () => {
    const error = new InvalidPasswordError(message)

    expect(error).toBeInstanceOf(DomainError)
    expect(error).toBeInstanceOf(InvalidPasswordError)
  })

  it('should have correct security flags (isOperational=true, loggable=false)', () => {
    const error = new InvalidPasswordError(message)

    expect(error.isOperational).toBe(true)

    expect(error.loggable).toBe(false)

    expect(error.message).toBe(message)
    expect(error.name).toBe('InvalidPasswordError')
  })
})
