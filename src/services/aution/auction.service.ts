import { CreateAuctionDTO } from '@/interfaces'
import { AuctionRepository } from '@/repository'

export const create = async (createData: CreateAuctionDTO) => {
  const result = await AuctionRepository.create(createData)

  return result
}

export const AuctionService = {}
