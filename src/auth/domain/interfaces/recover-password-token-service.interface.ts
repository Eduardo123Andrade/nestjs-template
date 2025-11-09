import { RecoverPasswordToken } from '../entities'

export const RECOVER_PASSWORD_TOKEN_SERVICE = Symbol(
  'IRecoverPasswordTokenService'
)
export interface IRecoverPasswordTokenService {
  create: (userId: string) => Promise<RecoverPasswordToken>
  find: (token: string) => Promise<RecoverPasswordToken>
  validateToken: (userId: string, token: string) => Promise<RecoverPasswordToken>
}
