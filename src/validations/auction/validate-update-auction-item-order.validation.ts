import { UpdateItemsOrder } from '@/interfaces'
import { UpdateAuctionItemsOrderSchema } from '@/schemas'
import { validationWrapper } from '@/utils'

export const validateUpdateAuctionItemOrderSchemaBody = (data: unknown): UpdateItemsOrder => {
  return validationWrapper(() => UpdateAuctionItemsOrderSchema.parse(data))
}
