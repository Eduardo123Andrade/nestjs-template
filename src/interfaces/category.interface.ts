import { BaseEntity } from './base-entity.interface'
import { SubcategoryDTO, SubcategoryResponse } from './subcategory.interface'

export interface CategoryDTO extends BaseEntity {
  isActive: boolean
  category: string
  subcategories: SubcategoryDTO[]
}

export interface CategoryResponse extends Omit<CategoryDTO, 'isActive' | 'createdAt' | 'updatedAt' | 'subcategories'> {
  subcategories: SubcategoryResponse[]
}
