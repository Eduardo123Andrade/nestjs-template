import { EmailVo, PasswordVo } from 'src/auth/domain/value-objects'
import { UserStatusEnum } from 'src/auth/utilities'

export interface UserPersistenceData {
  id: string
  email: EmailVo
  password: PasswordVo
  name: string
  surname: string
  phone: string
  birthday: Date
  status: UserStatusEnum

  createdAt?: Date
  updatedAt?: Date
}
