import { EmailVo, PasswordVo } from '../domain/value-objects'

export type CreateUserPayload = {
  email: EmailVo
  password: PasswordVo
  name: string
  cpf: string
  phone: string
  birthday: Date
}
