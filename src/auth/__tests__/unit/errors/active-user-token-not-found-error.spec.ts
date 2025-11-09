import { ActiveUserTokenNotFound } from 'src/auth/errors'
import { DomainError, EntityNotFound } from 'src/shared/errors'

describe('ActiveUserTokenNotFoundError', () => {
  it('should be defined', () => {
    expect(ActiveUserTokenNotFound).toBeDefined()
  })

  it('should create an instance with a default message', () => {
    const error = new ActiveUserTokenNotFound()
    expect(error).toBeInstanceOf(ActiveUserTokenNotFound)
    expect(error).toBeInstanceOf(EntityNotFound)
    expect(error).toBeInstanceOf(DomainError)

    expect(error.message).toBe('Active user token not found')
    expect(error.name).toBe('ActiveUserTokenNotFound')
  })

  it('should create an instance with a custom message', () => {
    const customMessage = 'Custom error message'
    const error = new ActiveUserTokenNotFound(customMessage)
    expect(error).toBeInstanceOf(ActiveUserTokenNotFound)
    expect(error.message).toBe(customMessage)
    expect(error.name).toBe('ActiveUserTokenNotFound')
  })
})
