import { EntityNotFound } from 'src/shared/errors'

export class ActiveUserTokenNotFound extends EntityNotFound {
  constructor(message = 'Active user token not found') {
    super(message, true, false)
    this.name = 'ActiveUserTokenNotFound'
  }
}
