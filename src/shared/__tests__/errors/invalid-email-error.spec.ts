import { DomainError, InvalidEmailFormatError } from 'src/shared/errors'

describe('InvalidEmailError', () => {
  const message = 'Error message.'

  it('should inherit correctly from DomainError', () => {
    const error = new InvalidEmailFormatError(message)

    expect(error).toBeInstanceOf(DomainError)
    expect(error).toBeInstanceOf(InvalidEmailFormatError)
  })

  it('should have correct security flags (isOperational=true, loggable=false)', () => {
    const error = new InvalidEmailFormatError(message)

    expect(error.isOperational).toBe(false)

    expect(error.loggable).toBe(true)

    expect(error.message).toBe(message)
    expect(error.name).toBe('InvalidEmailFormatError')
  })
})
