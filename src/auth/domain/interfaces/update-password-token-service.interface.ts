import { UpdatePasswordToken } from '../entities'

export const UPDATE_PASSWORD_TOKEN_SERVICE = Symbol(
  'IUpdatePasswordTokenService'
)
export interface IUpdatePasswordTokenService {
  create: (userId: string) => Promise<UpdatePasswordToken>
  find: (token: string) => Promise<UpdatePasswordToken>
  validateToken: (userId: string, token: string) => Promise<UpdatePasswordToken>
}
