import { AuctionDTO, AuctionResponse } from '@/interfaces'
import { AuctionStatus } from '@/types'

export const createAuctionView = (auction: AuctionDTO) => {
  const cleanAuction: AuctionResponse = {
    id: auction.id,
    title: auction.title,
    description: auction.description,
    status: auction.status.description as AuctionStatus,
    releaseDate: auction.releaseDate,
    finishDate: auction.finishDate,
  }

  return cleanAuction
}

export const AuctionView = {
  createAuctionView,
}
