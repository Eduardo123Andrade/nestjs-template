import { SubcategoryRepository } from '@/repository'

const getActiveSubcategories = async () => {
  const subcategories = await SubcategoryRepository.getActiveSubcategories()

  return subcategories
}

export const SubcategoryService = {
  getActiveSubcategories,
}
