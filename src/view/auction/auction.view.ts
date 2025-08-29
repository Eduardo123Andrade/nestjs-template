import { AuctionDTO, AuctionItemDTO, AuctionItemResponse, AuctionResponse } from '@/interfaces'
import { AuctionStatus } from '@/types'
import { AuctionItemView } from './auction-item.view'

const cleanItems = (items: AuctionItemDTO[], auctionId: string): AuctionItemResponse[] => {
  return items.map((item) => AuctionItemView.addAuctionItem(item, auctionId))
}

const createAuctionView = (auction: AuctionDTO) => {
  const cleanAuction: AuctionResponse = {
    id: auction.id,
    title: auction.title,
    description: auction.description,
    status: auction.status.description as AuctionStatus,
    releaseDate: auction.releaseDate,
    finishDate: auction.finishDate,
    items: cleanItems(auction.items, auction.id),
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
