import { Auction } from './../../node_modules/.prisma/client/index.d'
import { BaseEntity } from './base-entity.interface'

export interface AuctionItemDTO extends Partial<BaseEntity> {
  auctionId: string
  categoryId: string
  subcategoryId: string
  name: string
  description: string
  initialValue: number
  position: number
  isActive?: boolean
  images: ImageDTO[]
}

export interface ImageDTO {
  url: string
  itemId: string
}

export interface AuctionItemResponse extends Pick<AuctionItemDTO, 'name' | 'description' | 'id' | 'position' | 'initialValue'> {}
