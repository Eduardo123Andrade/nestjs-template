import { NotFoundException, UnauthorizedException } from '@/exceptions'
import { CreateAuctionItem } from '@/interfaces'
import { AuctionItemRepository, AuctionRepository, CategoryRepository } from '@/repository'

const create = async (auctionItem: CreateAuctionItem, userId: string) => {
  const auction = await AuctionRepository.findAuctionById(auctionItem.auctionId, true)

  if (!auction) throw new NotFoundException('Leilão não encontrado')

  if (auction.user && auction.user.id !== userId) throw new UnauthorizedException('Usuário não autorizado')

  const category = await CategoryRepository.getCategoryById(auctionItem.categoryId)

  const subCategory = category.subcategories.find((item) => item.id === auctionItem.subcategoryId)

  if (!subCategory) throw new NotFoundException('Subcategory not found')

  const position = auction.items.length + 1

  const result = await AuctionItemRepository.create(auctionItem, position)

  return result
}

export const AuctionItemService = {
  create,
}
