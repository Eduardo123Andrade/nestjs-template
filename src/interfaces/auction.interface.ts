import { AuctionStatus } from '@/types'
import { AuctionStatusDTO } from './auction-status.interface'
import { UserDto } from './user.interface'

interface _UserDto extends Omit<UserDto, 'status'> {}

export interface AuctionDTO {
  id: string
  title: string
  description: string
  status: AuctionStatusDTO
  user?: _UserDto
  releaseDate: Date
  finishDate: Date
  createdAt: Date
  updatedAt: Date
}

export interface CreateAuctionDTO extends Pick<AuctionDTO, 'title' | 'description' | 'releaseDate' | 'finishDate'> {}

export interface UpdateAuctionDTO extends Pick<AuctionDTO, 'title' | 'description'> {
  auctionId: string
}

export interface AuctionResponse extends Pick<AuctionDTO, 'id' | 'title' | 'description' | 'releaseDate' | 'finishDate'> {
  status: AuctionStatus
}
