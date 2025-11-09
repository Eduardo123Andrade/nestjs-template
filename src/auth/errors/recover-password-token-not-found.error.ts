import { EntityNotFound } from 'src/shared/errors'

export class RecoverPasswordTokenNotFound extends EntityNotFound {
  constructor(message = 'Recover password token not found') {
    super(message, true, false)
    this.name = 'RecoverPasswordTokenNotFound'
  }
}
