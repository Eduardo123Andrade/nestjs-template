import { AuctionFilter } from '@/interfaces'

interface Query {
  statusId: string | string[]
}

export const auctionFilterTransform = (query: unknown) => {
  const _query = query as Query

  const filter: AuctionFilter = {} as AuctionFilter
  if (!query) {
    return {
      statusIds: [],
    }
  }

  if (typeof _query.statusId === 'string') {
    filter.statusIds = [_query.statusId]
  }

  if (Array.isArray(_query.statusId)) {
    filter.statusIds = _query.statusId
  }

  return filter
}
