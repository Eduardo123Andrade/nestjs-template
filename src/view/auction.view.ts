import { AuctionDTO, AuctionItemDTO, AuctionItemResponse, AuctionResponse } from '@/interfaces'
import { AuctionStatus } from '@/types'

const cleanItems = (items: AuctionItemDTO[]): AuctionItemResponse[] => {
  return items.map((item) => ({
    id: item.id,
    name: item.name,
    description: item.description,
    initialValue: item.initialValue,
    position: item.position,
  }))
}

const createAuctionView = (auction: AuctionDTO) => {
  const cleanAuction: AuctionResponse = {
    id: auction.id,
    title: auction.title,
    description: auction.description,
    status: auction.status.description as AuctionStatus,
    releaseDate: auction.releaseDate,
    finishDate: auction.finishDate,
    items: cleanItems(auction.items),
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
