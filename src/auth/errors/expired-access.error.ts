import { DomainError } from 'src/shared/errors'

export class ExpiredAccess extends DomainError {
  constructor(message = 'Your access already expired') {
    super(message, true, false)
    this.name = 'ExpiredAccess'
  }
}
