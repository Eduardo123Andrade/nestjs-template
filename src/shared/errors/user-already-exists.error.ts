import { ConflictEntity } from './conflict-entity.error'

export class UserAlreadyExists extends ConflictEntity {
  constructor(message: string) {
    super(message, true, false)
    this.name = 'UserAlreadyExists'
  }
}
