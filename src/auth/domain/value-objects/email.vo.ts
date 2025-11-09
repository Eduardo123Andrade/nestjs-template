import { InvalidEmailFormatError } from 'src/shared/errors'

export class EmailVo {
  private readonly _value: string
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  private constructor(email: string) {
    this._value = email
  }

  public static create(email: string) {
    if (!this.EMAIL_REGEX.test(email)) {
      throw new InvalidEmailFormatError('Invalid email format')
    }
    return new EmailVo(email)
  }

  public static fromPersistence(email: string) {
    return new EmailVo(email)
  }

  get value(): string {
    return this._value
  }
}
