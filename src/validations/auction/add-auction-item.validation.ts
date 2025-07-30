import { AddAuctionItemSchema } from '@/schemas'
import { validationWrapper } from '@/utils'

export const validateAddAuctionItemSchemaBody = (data: unknown) => {
  return validationWrapper(() => AddAuctionItemSchema.parse(data))
}
