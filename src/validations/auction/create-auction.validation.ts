import { ActiveUserDTO, CreateAuctionDTO } from '@/interfaces'
import { CreateAuctionSchema } from '@/schemas'
import { validationWrapper } from '@/utils'

export const validateCreateAuctionSchemaBody = (data: unknown): CreateAuctionDTO => {
  return validationWrapper(() => CreateAuctionSchema.parse(data))
}
