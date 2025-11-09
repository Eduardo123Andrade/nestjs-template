import { ActiveUserToken, User } from '../entities'

export const AUTH_REPOSITORY_TOKEN = Symbol('IAuthRepository')

export interface IAuthRepository {
  findUserByEmail(email: string): Promise<User>
  save(user: User, activeToken: ActiveUserToken): Promise<void>
  activateUser(id: string): Promise<void>
  findUserById(id: string): Promise<User>
  updatePassword(userId: string, passwordHash: string): Promise<boolean>
}
