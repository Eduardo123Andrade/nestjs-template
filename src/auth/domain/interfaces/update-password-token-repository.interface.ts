import { UpdatePasswordToken } from '../entities'

export const UPDATE_PASSWORD_TOKEN_REPOSITORY_TOKEN = Symbol(
  'IUpdatePasswordTokenRepository'
)

export interface IUpdatePasswordTokenRepository {
  save(token: UpdatePasswordToken): Promise<void>

  findByToken(tokenString: string): Promise<UpdatePasswordToken | null>
}
