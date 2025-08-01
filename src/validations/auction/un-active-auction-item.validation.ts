import { UnActiveAuctionItem } from '@/interfaces'
import { UnActiveAuctionSchema } from '@/schemas'
import { validationWrapper } from '@/utils'

export const validateUnActiveAuctionSchemaBody = (data: unknown): UnActiveAuctionItem => {
  return validationWrapper(() => UnActiveAuctionSchema.parse(data))
}
