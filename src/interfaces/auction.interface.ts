import { AuctionStatusDTO } from './auction-status.interface'
import { UserDto } from './user.interface'

export interface AuctionDTO {
  id: string
  title: string
  description: string
  status: AuctionStatusDTO
  user: UserDto
  releaseDate?: Date
  finishDate?: Date
  createdAt: Date
  updatedAt: Date
}

export interface CreateAuctionDTO extends Omit<AuctionDTO, 'createdAt' | 'updatedAt' | 'user' | 'releaseDate' | 'status' | 'id'> {
  // userId: string
}
