import { DomainError, InvalidFormat } from 'src/shared/errors'

describe('InvalidFormat', () => {
  const message = 'Error message.'

  it('should inherit correctly from DomainError', () => {
    const error = new InvalidFormat(message, false, true)

    expect(error).toBeInstanceOf(DomainError)
    expect(error).toBeInstanceOf(InvalidFormat)
  })

  it('should have correct security flags (isOperational=false, loggable=true)', () => {
    const error = new InvalidFormat(message, false, true)

    expect(error.isOperational).toBe(false)

    expect(error.loggable).toBe(true)

    expect(error.message).toBe(message)
    expect(error.name).toBe('InvalidFormatError')
  })
})
