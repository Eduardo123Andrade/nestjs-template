import { DomainError } from 'src/shared/errors'

export class InvalidCredential extends DomainError {
  constructor() {
    super('Invalid credentials', true, false)
    this.name = 'InvalidCredential'
  }
}
