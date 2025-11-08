import { ConflictEntity, DomainError } from 'src/shared/errors'

describe('ConflictEntity', () => {
  const message = 'Error message.'

  it('should inherit correctly from DomainError', () => {
    const error = new ConflictEntity(message, true, false)

    expect(error).toBeInstanceOf(DomainError)
    expect(error).toBeInstanceOf(ConflictEntity)
  })

  it('should have correct security flags (isOperational=true, loggable=false)', () => {
    const error = new ConflictEntity(message, true, false)

    expect(error.isOperational).toBe(true)

    expect(error.loggable).toBe(false)

    expect(error.message).toBe(message)
    expect(error.name).toBe('ConflictEntityError')
  })
})
