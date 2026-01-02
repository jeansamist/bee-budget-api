import Category from '#models/category'
import { createCategoryValidator, updateCategoryValidator } from '#validators/category'

export class CategoryService {
  // Your code here

  async createCategory(userId: number, payload: any) {
    // Implementation for creating a category
    const data = await createCategoryValidator.validate(payload)
    const category = await Category.create({ ...data, userId })
    return category
  }

  async getCategoryById(id: number) {
    // Implementation for retrieving a category by ID
    const category = await Category.findOrFail(id)
    return category
  }

  async updateCategory(id: number, payload: any) {
    // Implementation for updating a category
    const category = await this.getCategoryById(id)
    const data = await updateCategoryValidator.validate(payload)
    category.merge(data)
    await category.save()
    return category
  }

  async deleteCategory(id: number) {
    // Implementation for deleting a category
    const category = await this.getCategoryById(id)
    await category.delete()
    return
  }
}
