import { InvalidFormat } from './invalid-format.error'

export class InvalidEmailFormatError extends InvalidFormat {
  constructor(message = 'Invalid email format') {
    super(message, false, true)
    this.name = 'InvalidEmailFormatError'
  }
}
