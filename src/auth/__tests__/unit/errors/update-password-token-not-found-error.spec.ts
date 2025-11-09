import { UpdatePasswordTokenNotFound } from 'src/auth/errors'
import { DomainError, EntityNotFound } from 'src/shared/errors'

describe('UpdatePasswordTokenNotFoundError', () => {
  it('should be defined', () => {
    expect(UpdatePasswordTokenNotFound).toBeDefined()
  })

  it('should create an instance with a default message', () => {
    const error = new UpdatePasswordTokenNotFound()
    expect(error).toBeInstanceOf(UpdatePasswordTokenNotFound)
    expect(error).toBeInstanceOf(EntityNotFound)
    expect(error).toBeInstanceOf(DomainError)

    expect(error.message).toBe('Update password token not found')
    expect(error.name).toBe('UpdatePasswordTokenNotFound')
  })

  it('should create an instance with a custom message', () => {
    const customMessage = 'Custom error message'
    const error = new UpdatePasswordTokenNotFound(customMessage)
    expect(error).toBeInstanceOf(UpdatePasswordTokenNotFound)
    expect(error.message).toBe(customMessage)
    expect(error.name).toBe('UpdatePasswordTokenNotFound')
  })
})
