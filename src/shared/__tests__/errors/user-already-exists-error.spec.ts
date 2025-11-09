import { DomainError, UserAlreadyExists } from 'src/shared/errors'

describe('UserAlreadyExists', () => {
  const message = 'Error message.'

  it('should inherit correctly from DomainError', () => {
    const error = new UserAlreadyExists(message)

    expect(error).toBeInstanceOf(DomainError)
    expect(error).toBeInstanceOf(UserAlreadyExists)
  })

  it('should have correct security flags (isOperational=true, loggable=false)', () => {
    const error = new UserAlreadyExists(message)

    expect(error.isOperational).toBe(true)

    expect(error.loggable).toBe(false)

    expect(error.message).toBe(message)
    expect(error.name).toBe('UserAlreadyExists')
  })
})
