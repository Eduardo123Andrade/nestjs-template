import { EmailVo, PasswordVo } from '../domain/value-objects'

export type CreateUserPayload = {
  email: EmailVo
  password: PasswordVo
  name: string
  surname: string
  phone: string
  birthday: Date
}
