import { User } from '../entities'

export const AUTH_TOKEN_SERVICE_TOKEN = Symbol('IAuthTokenService')

export type AuthTokenPayload = {
  sub: string
  iat: number
  exp: number
}

export interface IAuthTokenService {
  generateToken: (user: User) => Promise<string>
  validate: (token: string) => Promise<AuthTokenPayload>
}
