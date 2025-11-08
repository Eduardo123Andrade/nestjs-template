import { DomainError } from 'src/shared/errors'

export class ExpiredToken extends DomainError {
  constructor(message = 'Expired token') {
    super(message, true, false)
    this.name = 'ExpiredTokenError'
  }
}
