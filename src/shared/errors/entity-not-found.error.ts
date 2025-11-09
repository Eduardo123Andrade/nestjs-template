import { DomainError } from './domain.error'

export class EntityNotFound extends DomainError {
  constructor(message: string, isOperational: boolean, loggable: boolean) {
    super(message, isOperational, loggable)
    this.name = 'EntityNotFound'
  }
}
