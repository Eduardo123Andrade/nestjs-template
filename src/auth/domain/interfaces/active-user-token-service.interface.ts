import { ActiveUserToken } from '../entities'

export const ACTIVE_USER_TOKEN_SERVICE = Symbol('IActiveUserTokenService')

export interface IActiveUserTokenService {
  create: (userId: string) => Promise<ActiveUserToken>
  find: (token: string) => Promise<ActiveUserToken>
}
