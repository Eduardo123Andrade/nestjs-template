import { RecoverPasswordDto } from '@/interfaces'
import { RecoverPasswordSchema } from '@/schemas'
import { validationWrapper } from '@/utils'

export const validateRecoverPasswordSchemaBody = (data: unknown): RecoverPasswordDto => {
  return validationWrapper(() => RecoverPasswordSchema.parse(data))
}
