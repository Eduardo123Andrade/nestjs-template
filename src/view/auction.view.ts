import { AuctionDTO, AuctionResponse } from '@/interfaces'
import { AuctionStatus } from '@/types'

const createAuctionView = (auction: AuctionDTO) => {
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

const findAuctionByUserIdView = (auctions: AuctionDTO[]) => {
  const cleanAuctions = auctions.map(createAuctionView)

  return cleanAuctions
}

export const AuctionView = {
  createAuctionView,
  findAuctionByUserIdView,
}
