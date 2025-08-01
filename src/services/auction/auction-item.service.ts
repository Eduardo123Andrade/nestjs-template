import { BadRequestException, NotFoundException, UnauthorizedException } from '@/exceptions'
import { CreateAuctionItem, UpdateAuctionItem } from '@/interfaces'
import { AuctionItemRepository, AuctionRepository, CategoryRepository } from '@/repository'

const getAuctionAndValidateUser = async (auctionId: string, userId: string) => {
  const auction = await AuctionRepository.findAuctionById(auctionId, true)

  if (!auction) throw new NotFoundException('Leilão não encontrado')

  if (auction.user && auction.user.id !== userId) throw new UnauthorizedException('Usuário não autorizado')

  return auction
}

const create = async (auctionItem: CreateAuctionItem, userId: string) => {
  const auction = await getAuctionAndValidateUser(auctionItem.auctionId, userId)

  const category = await CategoryRepository.getCategoryById(auctionItem.categoryId)

  const subCategory = category.subcategories.find((item) => item.id === auctionItem.subcategoryId)

  if (!subCategory) throw new NotFoundException('Subcategory not found')

  const position = auction.items.length + 1

  const result = await AuctionItemRepository.create(auctionItem, position)

  return result
}

const unActiveItem = async (itemId: string, auctionId: string, userId: string) => {
  await getAuctionAndValidateUser(auctionId, userId)

  /**
   * TODO
   * validações futuras:
   *  - validar status do leilão
   *  - validar status do item
   */
  const result = await AuctionItemRepository.unActive(itemId)

  return result
}

const update = async (data: UpdateAuctionItem, userId: string) => {
  await getAuctionAndValidateUser(data.auctionId, userId)

  const item = await AuctionItemRepository.getItemById(data.id)

  if (!item.isActive) {
    throw new BadRequestException('This item is inactive')
  }

  const result = await AuctionItemRepository.update(data)

  return result
}

export const AuctionItemService = {
  create,
  unActiveItem,
  update,
}
