import { AuctionStatusRepository } from '@/repository'

const getAllStatus = async () => {
  return AuctionStatusRepository.getAllActiveStatus()
}

export const AuctionStatusService = {
  getAllStatus,
}
