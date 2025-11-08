import { InvalidCredential } from 'src/auth/errors'
import { DomainError } from 'src/shared/errors'

describe('InvalidCredential', () => {
  it('should be defined', () => {
    expect(InvalidCredential).toBeDefined()
  })

  it('should create an instance with a default message', () => {
    const error = new InvalidCredential()

    expect(error).toBeInstanceOf(InvalidCredential)
    expect(error).toBeInstanceOf(DomainError)

    expect(error.message).toBe('Invalid credentials')
    expect(error.name).toBe('InvalidCredential')
  })
})
