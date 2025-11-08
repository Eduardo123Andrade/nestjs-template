import { ExpiredAccess } from 'src/auth/errors/'
import { DomainError } from 'src/shared/errors'

describe('EntityNotFound', () => {
  it('should inherit correctly from DomainError', () => {
    const error = new ExpiredAccess()

    expect(error).toBeInstanceOf(DomainError)
    expect(error).toBeInstanceOf(ExpiredAccess)
  })

  it('should have correct security flags (isOperational=true, loggable=false)', () => {
    const error = new ExpiredAccess()

    expect(error.isOperational).toBe(true)

    expect(error.loggable).toBe(false)

    expect(error.message).toBe('Your access already expired')
    expect(error.name).toBe('ExpiredAccess')
  })
})
