import { DomainError } from './domain.error'

export class ConflictEntity extends DomainError {
  constructor(message: string, isOperational: boolean, loggable: boolean) {
    super(message, isOperational, loggable)
    this.name = 'ConflictEntityError'
  }
}
