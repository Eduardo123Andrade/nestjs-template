import { ResendActivationTokenLoginDto } from '@/interfaces'
import { VerifyExistsUserByEmailSchema } from '@/schemas'
import { validationWrapper } from '@/utils'

export const validateVerifyExistsUserByEmailSchemaSchemaBody = (data: unknown): ResendActivationTokenLoginDto => {
  return validationWrapper(() => VerifyExistsUserByEmailSchema.parse(data))
}
