import { generateRandomNumber } from 'src/auth/utilities'
import { generateUUID } from 'src/shared/utilities'

export class RecoverPasswordToken {
  private readonly _id: string
  private readonly _token: number
  private readonly _userId: string
  private readonly _expiresAt: Date

  private constructor(
    id: string,
    token: number,
    userId: string,
    expiresAt: Date
  ) {
    this._id = id
    this._token = token
    this._userId = userId
    this._expiresAt = expiresAt
  }

  public static create(
    userId: string,
    expiresInMinutes = 15
  ): RecoverPasswordToken {
    const id = generateUUID()
    const token = generateRandomNumber(6, 6)
    const expiresAt = new Date()
    expiresAt.setMinutes(expiresAt.getMinutes() + expiresInMinutes)
    return new RecoverPasswordToken(id, token, userId, expiresAt)
  }

  public static fromPersistence(data: {
    id: string
    token: number
    userId: string
    expiresAt: Date
  }): RecoverPasswordToken {
    return new RecoverPasswordToken(
      data.id,
      data.token,
      data.userId,
      data.expiresAt
    )
  }

  public get id(): string {
    return this._id
  }

  public get token(): number {
    return this._token
  }

  public get userId(): string {
    return this._userId
  }

  public get expiresAt(): Date {
    return this._expiresAt
  }
}
