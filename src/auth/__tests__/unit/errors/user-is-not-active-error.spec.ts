import { UserIsNotActive } from 'src/auth/errors'
import { DomainError } from 'src/shared/errors'

describe('UserIsNotActive', () => {
  it('should be defined', () => {
    expect(UserIsNotActive).toBeDefined()
  })

  it('should create an instance with a default message', () => {
    const error = new UserIsNotActive()

    expect(error).toBeInstanceOf(UserIsNotActive)
    expect(error).toBeInstanceOf(DomainError)

    expect(error.message).toBe('User is not active')
    expect(error.name).toBe('UserIsNotActive')
  })
})
