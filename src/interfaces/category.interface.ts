import { BaseEntity } from './base-entity.interface'
import { SubCategoryDTO, SubCategoryResponse } from './subcategory.interface'

export interface CategoryDTO extends BaseEntity {
  isActive: boolean
  category: string
  Subcategory: SubCategoryDTO[]
}

export interface CategoryResponse extends Omit<CategoryDTO, 'isActive' | 'createdAt' | 'updatedAt' | 'Subcategory'> {
  subcategories: SubCategoryResponse[]
}
