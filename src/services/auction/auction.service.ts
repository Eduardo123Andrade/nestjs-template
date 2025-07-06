import { NotFoundException, UnauthorizedException } from '@/exceptions'
import { AuctionDTO, CreateAuctionDTO } from '@/interfaces'
import { AuctionRepository } from '@/repository'
import { AuctionStatus } from '@/utils'

const create = async (createData: CreateAuctionDTO, userId: string): Promise<AuctionDTO> => {
  const result = await AuctionRepository.create(createData, userId)

  return result
}

const findById = async (auctionId: string, includeUser = false) => {
  const result = await AuctionRepository.findAuctionById(auctionId, includeUser)

  if (!result) throw new NotFoundException('Auction not found')

  return result
}

const validateStatusToEdit = async (auction: AuctionDTO, message = 'Invalid status to edit') => {
  const canEdit = auction.status.description === AuctionStatus.ACTIVE
  if (!canEdit) throw new UnauthorizedException(message)

  return canEdit
}

const cancelAuction = async (auctionId: string, userId: string) => {
  const auction = await findById(auctionId, true)
  validateStatusToEdit(auction, "Auction can't be canceled, cause the status is different to 'ACTIVE'")

  const belongToCurrentUser = auction.user?.id === userId

  if (!belongToCurrentUser) throw new UnauthorizedException('User not allowed to cancel this auction')

  const result = await AuctionRepository.cancelAuction(auctionId)
  return result
}

export const AuctionService = {
  create,
  findById,
  cancelAuction,
}
