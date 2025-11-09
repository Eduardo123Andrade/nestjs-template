import { InvalidFormat } from './invalid-format.error'

export class InvalidPasswordError extends InvalidFormat {
  constructor(message: string) {
    super(message, true, false)
    this.name = 'InvalidPasswordError'
  }
}
