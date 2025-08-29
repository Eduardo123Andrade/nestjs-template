import { BaseEntity } from './base-entity.interface'

export interface ImageDTO extends BaseEntity {
  url: string
  itemId: string
}

export interface ImageResponse {
  id: string
  url: string
}
