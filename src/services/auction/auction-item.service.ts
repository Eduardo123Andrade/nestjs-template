import { BadRequestException, NotFoundException, UnauthorizedException } from '@/exceptions'
import { AuctionDTO, CreateAuctionItem, UpdateAuctionItem, UpdateItemsOrder } from '@/interfaces'
import { AuctionItemRepository, AuctionRepository, CategoryRepository } from '@/repository'
import { ImageUploadService } from '../image-upload.service'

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

  let imagePaths: string[] = []

  imagePaths = await ImageUploadService.saveImageFiles(auctionItem.images)

  const result = await AuctionItemRepository.create(auctionItem, position, imagePaths)

  await AuctionRepository.setStatusAsCreated(auction.id)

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

  const imagePaths = await ImageUploadService.saveImageFiles(data.images)

  const result = await AuctionItemRepository.update(data, imagePaths)

  return result
}

const updateItemsOrder = async (data: UpdateItemsOrder, userId: string): Promise<AuctionDTO> => {
  const auction = await getAuctionAndValidateUser(data.auctionId, userId)

  const activeItems = auction.items.filter((item) => item.isActive)

  if (activeItems.length !== data.items.length) {
    throw new BadRequestException('Invalid items length')
  }

  const itemsIds = data.items.map((item) => item.id)

  const itemsFromDb = activeItems.filter((item) => itemsIds.includes(item.id))

  if (itemsFromDb.length !== data.items.length) {
    throw new NotFoundException('Some items not found')
  }

  await AuctionItemRepository.updateItemsOrder(data)

  const _auction = await AuctionRepository.findAuctionById(data.auctionId, true)

  const _activeItems = _auction.items.filter((item) => item.isActive)

  return {
    ..._auction,
    items: _activeItems,
  }
}

export const AuctionItemService = {
  create,
  unActiveItem,
  update,
  updateItemsOrder,
}
