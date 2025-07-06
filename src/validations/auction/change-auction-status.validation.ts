import { ChangeAuctionSchema } from '@/schemas'
import { validationWrapper } from '@/utils'

export const validateChanceAuctionStatusSchemaBody = (data: unknown) => {
  return validationWrapper(() => ChangeAuctionSchema.parse(data))
}
