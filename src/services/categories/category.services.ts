import { CategoryRepository } from '@/repository'

const getActiveCategories = async () => {
  const categories = await CategoryRepository.getActiveCategories()

  return categories
}

export const CategoryService = {
  getActiveCategories,
}
