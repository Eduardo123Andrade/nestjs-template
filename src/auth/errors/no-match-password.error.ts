import { DomainError } from 'src/shared/errors'

export class NoMatchPasswordError extends DomainError {
  constructor(message = 'Password dont match with Confirm Password') {
    super(message, true, true)
    this.name = 'NoMatchPasswordError'
  }
}
