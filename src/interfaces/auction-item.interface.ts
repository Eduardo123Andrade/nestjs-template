import { MultipartFile } from '@fastify/multipart'
import { AuctionDTO } from './auction.interface'
import { BaseEntity } from './base-entity.interface'
import { CategoryDTO } from './category.interface'
import { SubcategoryDTO } from './subcategory.interface'
import { ImageDTO } from './image.interface'

export interface AuctionItemDTO extends BaseEntity {
  name: string
  description: string
  initialValue: number
  position: number
  isActive: boolean
  // TODO - validar ser realmente precisa desses items, ou puxo do banco sem eles
  auctionId: string
  categoryId: string
  subcategoryId: string
  auction?: AuctionDTO
  category: CategoryDTO
  subcategory: SubcategoryDTO
  images?: ImageDTO[]
}

export interface CreateAuctionItem extends Pick<AuctionItemDTO, 'name' | 'description' | 'initialValue'> {
  auctionId: string
  categoryId: string
  subcategoryId: string
  images: MultipartFile[]
}

export interface AuctionItemResponse extends Pick<AuctionItemDTO, 'name' | 'description' | 'id' | 'position' | 'initialValue'> {
  categoryId: string
  category: string
  subcategoryId: string
  subcategory: string
  auctionId: string
}

export interface UnActiveAuctionItem {
  auctionId: string
  auctionItemId: string
}

export interface SetAuctionStatusAsCreated {
  auctionId: string
}

export interface UpdateAuctionItem extends CreateAuctionItem {
  id: string
  imagesToDelete: string[]
}

export interface UpdateItemsOrder {
  auctionId: string
  items: {
    id: string
    position: number
  }[]
}
