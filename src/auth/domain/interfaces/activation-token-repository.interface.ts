import { ActiveUserToken } from '../entities'

export interface IActivationTokenRepository {
  save(token: ActiveUserToken): Promise<void>

  findByToken(tokenString: string): Promise<ActiveUserToken | null>
}

export const ACTIVATION_TOKEN_REPOSITORY_TOKEN = Symbol(
  'IActivationTokenRepository'
)
