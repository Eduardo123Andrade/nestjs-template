import { Auction } from './../../node_modules/.prisma/client/index.d'
import { BaseEntity } from './base-entity.interface'

export interface AuctionItemDTO extends BaseEntity {
  auctionId: string
  categoryId: string
  subcategoryId: string
  name: string
  description: string
  initialValue: number
  position: number
  isActive: boolean
}

export interface AuctionItemResponse extends Pick<AuctionItemDTO, 'name' | 'description' | 'id' | 'position' | 'initialValue'> {}
