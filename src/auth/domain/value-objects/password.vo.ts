import { InvalidPasswordError } from 'src/shared/errors'
import { IHashPassword } from '../interfaces/hash-password.interface'

export class PasswordVo {
  private readonly _value: string
  private static readonly MIN_LENGTH = 8
  private static readonly MAX_LENGTH = 64
  private static readonly PASSWORD_REGEX =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

  private constructor(password: string) {
    this._value = password
  }

  public static create(password: string) {
    if (
      password.length < this.MIN_LENGTH ||
      password.length > this.MAX_LENGTH
    ) {
      throw new InvalidPasswordError(
        `Password must be between ${this.MIN_LENGTH} and ${this.MAX_LENGTH} characters long`
      )
    }
    if (!this.PASSWORD_REGEX.test(password)) {
      throw new InvalidPasswordError(
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
      )
    }
    return new PasswordVo(password)
  }

  public static fromHash(hash: string): PasswordVo {
    if (!hash || hash.length < 50) {
      throw new InvalidPasswordError(
        'Invalid hash string received from persistence.'
      )
    }
    return new PasswordVo(hash)
  }

  public async hash(hashService: IHashPassword): Promise<PasswordVo> {
    const hashedValue = await hashService.hash(this.value)
    return PasswordVo.fromHash(hashedValue)
  }

  public async compare(
    plainPassword: string,
    hashService: IHashPassword
  ): Promise<boolean> {
    return await hashService.compare(this.value, plainPassword)
  }

  get value(): string {
    return this._value
  }
}
