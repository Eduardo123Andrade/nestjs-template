import { RecoverPasswordTokenNotFound } from 'src/auth/errors'
import { DomainError, EntityNotFound } from 'src/shared/errors'

describe('RecoverPasswordTokenNotFoundError', () => {
  it('should be defined', () => {
    expect(RecoverPasswordTokenNotFound).toBeDefined()
  })

  it('should create an instance with a default message', () => {
    const error = new RecoverPasswordTokenNotFound()
    expect(error).toBeInstanceOf(RecoverPasswordTokenNotFound)
    expect(error).toBeInstanceOf(EntityNotFound)
    expect(error).toBeInstanceOf(DomainError)

    expect(error.message).toBe('Recover password token not found')
    expect(error.name).toBe('RecoverPasswordTokenNotFound')
  })

  it('should create an instance with a custom message', () => {
    const customMessage = 'Custom error message'
    const error = new RecoverPasswordTokenNotFound(customMessage)
    expect(error).toBeInstanceOf(RecoverPasswordTokenNotFound)
    expect(error.message).toBe(customMessage)
    expect(error.name).toBe('RecoverPasswordTokenNotFound')
  })
})
