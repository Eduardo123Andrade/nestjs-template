import { SubcategoryDTO, SubcategoryResponse } from '@/interfaces'

export const subcategoriesView = (subcategories: SubcategoryDTO[]): SubcategoryResponse[] => {
  const cleanSubcategories: SubcategoryResponse[] = subcategories.map((subcategory) => {
    return {
      id: subcategory.id,
      categoryId: subcategory.categoryId,
      subcategory: subcategory.subcategory
    }
  })

  return cleanSubcategories
}

export const SubcategoryView = {
  subcategoriesView,
}
