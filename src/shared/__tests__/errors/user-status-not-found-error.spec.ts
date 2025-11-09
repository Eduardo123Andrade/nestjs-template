import {
  DomainError,
  EntityNotFound,
  UserStatusNotFound,
} from 'src/shared/errors'

describe('UserStatusNotFound', () => {
  const message = 'Error message.'

  it('should inherit correctly from DomainError', () => {
    const error = new UserStatusNotFound(message)

    expect(error).toBeInstanceOf(DomainError)
    expect(error).toBeInstanceOf(EntityNotFound)
    expect(error).toBeInstanceOf(UserStatusNotFound)
  })

  it('should have correct security flags (isOperational=true, loggable=false)', () => {
    const error = new UserStatusNotFound(message)

    expect(error.isOperational).toBe(false)

    expect(error.loggable).toBe(true)

    expect(error.message).toBe(message)
    expect(error.name).toBe('UserStatusNotFound')
  })
})
