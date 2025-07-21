import { CategoryDTO, CategoryResponse } from '@/interfaces'

export const categoriesView = (categories: CategoryDTO[]): CategoryResponse[] => {
  const cleanCategories: CategoryResponse[] = categories.map((category) => {
    return {
      id: category.id,
      category: category.category,
      subcategories: category.subcategories.map((subcategory) => {
        return {
          id: subcategory.id,
          categoryId: subcategory.categoryId,
          subcategory: subcategory.subcategory,
        }
      }),
    }
  })

  return cleanCategories
}

export const CategoryView = {
  categoriesView,
}
