import { AuctionItemDTO, AuctionItemResponse } from '@/interfaces'

export const addAuctionItem = (data: AuctionItemDTO, auctionId: string): AuctionItemResponse => {
  const result = {
    categoryId: data.category.id,
    category: data.category.category,
    subcategoryId: data.subcategory.id,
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

const updateAuctionItem = (data: AuctionItemDTO, auctionId: string): AuctionItemResponse => {
  return addAuctionItem(data, auctionId)
}

const getItemsByAuctionId = (data: AuctionItemDTO[], auctionId: string): AuctionItemResponse[] => {
  const result = data.map((item) => {
    return addAuctionItem(item, auctionId)
  })

  return result
}

export const AuctionItemView = {
  addAuctionItem,
  updateAuctionItem,
  getItemsByAuctionId,
}
