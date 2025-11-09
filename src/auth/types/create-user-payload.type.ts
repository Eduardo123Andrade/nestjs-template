import { CpfVo, EmailVo, PasswordVo } from '../domain/value-objects'

export type CreateUserPayload = {
  email: EmailVo
  password: PasswordVo
  name: string
  cpf: CpfVo
  phone: string
  birthday: Date
}
