import { BaseEntity } from './base-entity.interface'

export interface SubcategoryDTO extends BaseEntity {
  categoryId: string
  isActive: boolean
  subcategory: string
}

export interface SubcategoryResponse extends Omit<SubcategoryDTO, 'isActive' | 'createdAt' | 'updatedAt'> {}
