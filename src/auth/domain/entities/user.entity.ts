import { UserPersistenceData } from 'src/auth/infrastructure/types'
import { CreateUserPayload } from 'src/auth/types'
import { UserStatusEnum } from 'src/auth/utilities'
import { generateUUID } from 'src/shared/utilities'
import { EmailVo, PasswordVo } from '../value-objects'
import { IHashPassword } from '../interfaces'
import { UserIsNotActive } from 'src/auth/errors'

export class User {
  private readonly _id: string
  private readonly _email: EmailVo
  private readonly _password: PasswordVo
  private readonly _name: string
  private readonly _surname: string
  private readonly _phone: string
  private readonly _birthday: Date
  private _status: UserStatusEnum

  constructor(
    id: string,
    email: EmailVo,
    password: PasswordVo,
    name: string,
    surname: string,
    phone: string,
    birthday: Date,
    status: UserStatusEnum
  ) {
    this._id = id
    this._email = email
    this._password = password
    this._name = name
    this._surname = surname
    this._phone = phone
    this._birthday = birthday
    this._status = status
  }

  public static create(payload: CreateUserPayload) {
    const id = generateUUID()
    return new User(
      id,
      payload.email,
      payload.password,
      payload.name,
      payload.surname,
      payload.phone,
      payload.birthday,
      UserStatusEnum.INACTIVE
    )
  }

  public static fromPersisted(payload: UserPersistenceData) {
    return new User(
      payload.id,
      payload.email,
      payload.password,
      payload.name,
      payload.surname,
      payload.phone,
      payload.birthday,
      payload.status
    )
  }

  public toPersistence() {
    return {
      id: this._id,
      email: this._email.value,
      password: this._password.value,
      status: this._status,
      name: this._name,
      surname: this._surname,
      phone: this._phone,
      birthday: this._birthday,
    }
  }

  public ensureIsActive() {
    if (this._status !== UserStatusEnum.ACTIVE) throw new UserIsNotActive()
    return true
  }

  public activeUser() {
    this._status = UserStatusEnum.ACTIVE
  }

  public validatePassword(
    plainPassword: string,
    hashService: IHashPassword
  ): Promise<boolean> {
    return this._password.compare(plainPassword, hashService)
  }

  get id() {
    return this._id
  }

  get email(): EmailVo {
    return this._email
  }

  get password(): PasswordVo {
    return this._password
  }

  get name() {
    return this._name
  }

  get surname() {
    return this._surname
  }

  get phone() {
    return this._phone
  }

  get birthday() {
    return this._birthday
  }
  get status(): UserStatusEnum {
    return this._status
  }
}
