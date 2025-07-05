import { UserStatus } from '@/types'
import { UserStatusDTO } from './user-status.interface'

export interface UserDto {
  id: string
  email: string
  name: string
  password: string
  cpf: string
  phone: string
  status: UserStatusDTO
  // status: UserStatus
  birthdate: Date
  createdAt: Date
  updatedAt: Date
}

export interface CreateUserDto extends Omit<UserDto, 'id' | 'createdAt' | 'updatedAt' | 'status'> {
  confirmPassword: string
}

export interface UserResponse extends Pick<UserDto, 'name' | 'email' | 'phone'> {
  status: UserStatus
}

export interface UserLoginDto extends Pick<UserDto, 'email' | 'password'> {}

export interface ResendActivationTokenLoginDto extends Pick<UserDto, 'email'> {}
