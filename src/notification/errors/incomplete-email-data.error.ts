import { DomainError } from 'src/shared/errors'

export class IncompleteEmailDataError extends DomainError {
  constructor() {
    super('Email transmission data is incomplete', true, true)
    this.name = 'IncompleteEmailDataError'
  }
}
