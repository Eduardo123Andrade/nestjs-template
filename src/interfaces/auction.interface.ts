import { AuctionStatus } from '@/types'
import { AuctionStatusDTO } from './status/auction-status.interface'
import { UserDto } from './user.interface'
import { BaseEntity } from './base-entity.interface'
import { AuctionItemDTO, AuctionItemResponse } from './auction-item.interface'

interface _UserDto extends Omit<UserDto, 'status'> {}

export interface AuctionDTO extends BaseEntity {
  title: string
  description: string
  status: AuctionStatusDTO
  items: AuctionItemDTO[]
  user?: _UserDto
  releaseDate: Date
  finishDate: Date
}

export interface CreateAuctionDTO extends Pick<AuctionDTO, 'title' | 'description' | 'releaseDate' | 'finishDate'> {}

export interface UpdateAuctionDTO extends Pick<AuctionDTO, 'title' | 'description'> {
  auctionId: string
}

export interface AuctionResponse extends Pick<AuctionDTO, 'id' | 'title' | 'description' | 'releaseDate' | 'finishDate'> {
  status: AuctionStatus
  items: AuctionItemResponse[]
}

export interface AuctionFilter {
  statusIds: string[]
}
