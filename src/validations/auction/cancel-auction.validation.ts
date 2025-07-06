import { CancelAuctionSchema } from '@/schemas'
import { validationWrapper } from '@/utils'

export const validateCancelAuctionSchemaBody = (data: unknown) => {
  return validationWrapper(() => CancelAuctionSchema.parse(data))
}
