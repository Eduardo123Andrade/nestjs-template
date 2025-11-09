import { DomainError, UserNotFound } from 'src/shared/errors'
import { EntityNotFound } from 'src/shared/errors/entity-not-found.error'

describe('UserNotFound', () => {
  const message = 'Error message.'

  it('should inherit correctly from DomainError', () => {
    const error = new UserNotFound(message)

    expect(error).toBeInstanceOf(DomainError)
    expect(error).toBeInstanceOf(EntityNotFound)
    expect(error).toBeInstanceOf(UserNotFound)
  })

  it('should have correct security flags (isOperational=true, loggable=false)', () => {
    const error = new UserNotFound(message)

    expect(error.isOperational).toBe(true)

    expect(error.loggable).toBe(false)

    expect(error.message).toBe(message)
    expect(error.name).toBe('UserNotFound')
  })
})
