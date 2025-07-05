import { RepositoryException } from '@/exceptions'

type ValidationFunction<T> = () => Promise<T>

export const repositoryWrapper = async <T>(asyncCallBackFunction: ValidationFunction<T>) => {
  try {
    return await asyncCallBackFunction()
  } catch (error) {
    throw RepositoryException.formatError(error)
  }
}
