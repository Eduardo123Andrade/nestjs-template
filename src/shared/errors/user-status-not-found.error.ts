import { EntityNotFound } from './entity-not-found.error'

export class UserStatusNotFound extends EntityNotFound {
  constructor(message: string) {
    super(message, false, true)
    this.name = 'UserStatusNotFound'
  }
}
