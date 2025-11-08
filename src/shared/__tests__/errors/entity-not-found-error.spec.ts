import { DomainError } from 'src/shared/errors'
import { EntityNotFound } from 'src/shared/errors/entity-not-found.error'

describe('EntityNotFound', () => {
  const message = 'Error message.'

  it('should inherit correctly from DomainError', () => {
    const error = new EntityNotFound(message, true, false)

    expect(error).toBeInstanceOf(DomainError)
    expect(error).toBeInstanceOf(EntityNotFound)
  })

  it('should have correct security flags (isOperational=true, loggable=false)', () => {
    const error = new EntityNotFound(message, true, false)

    expect(error.isOperational).toBe(true)

    expect(error.loggable).toBe(false)

    expect(error.message).toBe(message)
    expect(error.name).toBe('EntityNotFound')
  })
})
