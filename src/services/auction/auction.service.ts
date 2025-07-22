import { BadRequestException, NotFoundException, UnauthorizedException } from '@/exceptions'
import { AuctionDTO, CreateAuctionDTO, UpdateAuctionDTO } from '@/interfaces'
import { AuctionRepository } from '@/repository'
import { AuctionStatus, isDateBiggerThanOrEquals, isDateOlderThanToday } from '@/utils'

interface IDs {
  auctionId: string
  userId: string
}
interface Messages {
  statusMessage: string
  wrongUserMessage: string
}

const create = async (createData: CreateAuctionDTO, userId: string): Promise<AuctionDTO> => {
  if (!isDateOlderThanToday(createData.releaseDate)) throw new BadRequestException('Data de lançamento não deve ser menor que o dia de hoje')

  if (!isDateOlderThanToday(createData.finishDate)) throw new BadRequestException('Data de encerramento não deve ser menor que o dia de hoje')

  if (!isDateBiggerThanOrEquals(createData.releaseDate, createData.finishDate, 24))
    throw new BadRequestException('Data de encerramento deve ser pelo menos 24h a mais que a data de lançamento')

  const result = await AuctionRepository.create(createData, userId)

  return result
}

const findById = async (auctionId: string, includeUser = false) => {
  const result = await AuctionRepository.findAuctionById(auctionId, includeUser)

  return result
}

const getAuctionOrThrowException = async ({ auctionId, userId }: IDs, { wrongUserMessage, statusMessage }: Messages) => {
  const auction = await findById(auctionId, true)
  validateStatusToEdit(auction, statusMessage)

  const belongToCurrentUser = auction.user?.id === userId

  if (!belongToCurrentUser) throw new UnauthorizedException(wrongUserMessage)

  return auction
}

const validateStatusToEdit = (auction: AuctionDTO, message = 'Invalid status to edit') => {
  const canEdit = auction.status?.description === AuctionStatus.CREATED

  if (!canEdit) throw new UnauthorizedException(message)

  return canEdit
}

const cancelAuction = async (auctionId: string, userId: string) => {
  await getAuctionOrThrowException(
    { auctionId, userId },
    {
      statusMessage: "Auction can't be canceled, cause the status is different to 'CREATED'",
      wrongUserMessage: 'User not allowed to cancel this auction',
    },
  )
  const result = await AuctionRepository.cancelAuction(auctionId)

  return result
}

const edit = async (data: UpdateAuctionDTO, userId: string) => {
  await getAuctionOrThrowException(
    {
      auctionId: data.auctionId,
      userId: userId,
    },
    {
      statusMessage: "Auction can't be edited, cause the status is different to 'CREATED'",
      wrongUserMessage: 'User not allowed to edit this auction',
    },
  )

  const result = await AuctionRepository.edit(data)

  return result
}

const publish = async (auctionId: string, userId: string): Promise<AuctionDTO> => {
  await getAuctionOrThrowException(
    { auctionId, userId },
    {
      statusMessage: "Auction can't be published, cause the status is different to 'CREATED'",
      wrongUserMessage: 'User not allowed to edit this auction',
    },
  )
  // TODO - validar a quantidade de itens a leiloados

  const result = await AuctionRepository.publish(auctionId)

  return result
}

const findAuctionByUserId = async (userId: string) => {
  const result = await AuctionRepository.findAuctionByUserId(userId)

  return result
}

export const AuctionService = {
  create,
  edit,
  findById,
  cancelAuction,
  publish,
  findAuctionByUserId,
}
