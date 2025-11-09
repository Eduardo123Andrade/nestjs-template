import { UserStatus } from 'src/auth/types/user-status.type'

export const STATUS_LOOKUP_TOKEN = Symbol('IStatusLookupRepository')

export interface IStatusLookupRepository {
  getIdByStatus(status: UserStatus): Promise<string>
}
