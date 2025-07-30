import { AuctionItemDTO, AuctionItemResponse } from '@/interfaces'

export const addAuctionItem = (data: AuctionItemDTO, auctionId: string): AuctionItemResponse => {
  const result = {
    category: data.category.category,
    subcategory: data.subcategory.subcategory,
    description: data.description,
    name: data.name,
    id: data.id,
    position: data.position,
    initialValue: data.initialValue,
    auctionId: auctionId,
  }

  return result
}

export const AuctionItemView = {
  addAuctionItem,
}
