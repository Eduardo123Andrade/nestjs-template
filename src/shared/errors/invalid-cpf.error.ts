import { InvalidFormat } from './invalid-format.error'

export class InvalidCpfError extends InvalidFormat {
  constructor(message = 'Invalid CPF format') {
    super(message, false, true)
    this.name = 'InvalidCpfError'
  }
}
