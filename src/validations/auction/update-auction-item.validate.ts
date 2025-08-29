import { UpdateAuctionItem } from '@/interfaces'
import { UpdateAuctionItemSchema } from '@/schemas'
import { validationWrapper } from '@/utils'

export const validateUpdateAuctionItemSchemaBody = (data: unknown): UpdateAuctionItem => {
  return validationWrapper(() => UpdateAuctionItemSchema.parse(data))
}
