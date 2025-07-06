import { UpdateAuctionDTO } from '@/interfaces'
import { EditAuctionSchema } from '@/schemas'
import { validationWrapper } from '@/utils'

export const validateEditAuctionSchemaBody = (data: unknown): UpdateAuctionDTO => {
  return validationWrapper(() => EditAuctionSchema.parse(data))
}
