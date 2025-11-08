import { DomainError } from 'src/shared/errors'

export class UserIsNotActive extends DomainError {
  constructor() {
    super('User is not active', true, false)
    this.name = 'UserIsNotActive'
  }
}
