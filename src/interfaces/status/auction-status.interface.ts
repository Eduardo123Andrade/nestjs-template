import { Status } from './status-entity.interface'

export interface AuctionStatusDTO extends Pick<Status, 'id' | 'description'> {}
