import { BaseEntity } from './base-entity.interface'

export interface SubCategoryDTO extends BaseEntity {
  categoryId: string
  isActive: boolean
  subcategory: string
}

export interface SubCategoryResponse extends Omit<SubCategoryDTO, 'isActive' | 'createdAt' | 'updatedAt'> {}
