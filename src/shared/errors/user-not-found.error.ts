import { EntityNotFound } from './entity-not-found.error'

export class UserNotFound extends EntityNotFound {
  constructor(message: string) {
    super(message, true, false)
    this.name = 'UserNotFound'
  }
}
