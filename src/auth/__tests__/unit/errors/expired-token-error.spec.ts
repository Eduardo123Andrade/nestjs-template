import { ExpiredToken } from 'src/auth/errors/'
import { DomainError } from 'src/shared/errors'

describe('EntityNotFound', () => {
  it('should inherit correctly from DomainError', () => {
    const error = new ExpiredToken()

    expect(error).toBeInstanceOf(DomainError)
    expect(error).toBeInstanceOf(ExpiredToken)
  })

  it('should have correct security flags (isOperational=true, loggable=false)', () => {
    const error = new ExpiredToken()

    expect(error.isOperational).toBe(true)

    expect(error.loggable).toBe(false)

    expect(error.message).toBe('Expired token')
    expect(error.name).toBe('ExpiredTokenError')
  })
})
