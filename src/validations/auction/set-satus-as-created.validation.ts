import { SetAuctionStatusAsCreated } from '@/interfaces'
import { SetStatusAsCreatedSchema } from '@/schemas'
import { validationWrapper } from '@/utils'

export const validateSetStatusAsCreatedAuctionSchemaBody = (data: unknown): SetAuctionStatusAsCreated => {
  return validationWrapper(() => SetStatusAsCreatedSchema.parse(data))
}
