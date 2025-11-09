import { RecoverPasswordToken } from '../entities'

export const RECOVER_PASSWORD_TOKEN_REPOSITORY_TOKEN = Symbol(
  'IRecoverPasswordTokenRepository'
)

export interface IRecoverPasswordTokenRepository {
  save(token: RecoverPasswordToken): Promise<void>

  findByToken(tokenString: string): Promise<RecoverPasswordToken | null>
}
