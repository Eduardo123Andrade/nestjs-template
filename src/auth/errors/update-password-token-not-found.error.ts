import { EntityNotFound } from 'src/shared/errors'

export class UpdatePasswordTokenNotFound extends EntityNotFound {
  constructor(message = 'Update password token not found') {
    super(message, true, false)
    this.name = 'UpdatePasswordTokenNotFound'
  }
}
