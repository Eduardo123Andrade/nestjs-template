import { AuctionStatusDTO } from '@/interfaces'

const translateToPtBr = (auctionStatus: AuctionStatusDTO) => {
  const _AuctionStatus = {
    ACTIVE: 'ATIVO',
    INACTIVE: 'INATIVO',
    PUBLISHED: 'PUBLICADO',
    CANCELLED: 'CANCELADO',
    CREATED: 'CRIADO',
    CREATING: 'CRIANDO',
  }

  return _AuctionStatus[auctionStatus.description]
}

const translateAll = (auctionStatusDTO: AuctionStatusDTO[]) => {
  return auctionStatusDTO.map((item) => ({ id: item.id, description: translateToPtBr(item) }))
}

export const AuctionStatusView = { translateAll }
