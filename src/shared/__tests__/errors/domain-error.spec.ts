import { DomainError } from 'src/shared/errors'

describe('DomainError', () => {
  const message = 'Test domain invariant failed.'

  it('should inherit from the native Error class', () => {
    const error = new DomainError(message)
    // 1. Inheritance Check
    expect(error).toBeInstanceOf(Error)
    expect(error).toBeInstanceOf(DomainError)
  })

  it('should set the message and name correctly', () => {
    const error = new DomainError(message)
    // 2. Message and Name Check
    expect(error.message).toBe(message)
    expect(error.name).toBe('DomainError')
  })

  it('should set default operational and loggable flags correctly', () => {
    const error = new DomainError(message)
    // 3. Metadata Check (Defaults)
    expect(error.isOperational).toBe(true)
    expect(error.loggable).toBe(true)
  })
})
