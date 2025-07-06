import { AuctionDTO, CreateAuctionDTO } from '@/interfaces'
import { AuctionRepository } from '@/repository'

export const create = async (createData: CreateAuctionDTO, userId: string): Promise<AuctionDTO> => {
  const result = await AuctionRepository.create(createData, userId)

  return result
}

export const AuctionService = {
  create,
}
