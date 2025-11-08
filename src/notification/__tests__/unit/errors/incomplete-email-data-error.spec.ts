import { IncompleteEmailDataError } from 'src/notification/errors'
import { DomainError } from 'src/shared/errors'

describe('IncompleteEmailDataError', () => {
  it('should be defined', () => {
    expect(IncompleteEmailDataError).toBeDefined()
  })

  it('should create an instance with a default message', () => {
    const error = new IncompleteEmailDataError()

    expect(error).toBeInstanceOf(IncompleteEmailDataError)
    expect(error).toBeInstanceOf(DomainError)

    expect(error.message).toBe('Email transmission data is incomplete')
    expect(error.name).toBe('IncompleteEmailDataError')
  })
})
