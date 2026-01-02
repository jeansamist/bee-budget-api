import { Response } from '#models/response'
import { CategoryService } from '#services/category_service'
import { UserService } from '#services/user_service'
import type { HttpContext } from '@adonisjs/core/http'

export default class CategoriesController {
  constructor(
    protected userService: UserService,
    protected categoryService: CategoryService
  ) {}
  /**
   * Display a list of resource
   */
  async index({ response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const categories = await this.userService.getCategories(userId)
    return response.ok(Response.success(categories, 'Categories fetched successfully'))
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const payload = request.body()
    const category = await this.categoryService.createCategory(userId, payload)
    return response.ok(Response.success(category, 'Category created successfully'))
  }

  /**
   * Show individual record
   */
  async show({ params, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const category = await this.categoryService.getCategoryById(Number(params.id))
    if (category.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this category')
      )
    }
    return response.ok(Response.success(category, 'Category fetched successfully'))
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const payload = request.body()
    const category = await this.categoryService.getCategoryById(Number(params.id))
    if (category.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this category')
      )
    }
    const updatedCategory = await this.categoryService.updateCategory(Number(params.id), payload)
    return response.ok(Response.success(updatedCategory, 'Category updated successfully'))
  }

  /**
   * Delete record
   */
  async destroy({ params, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const category = await this.categoryService.getCategoryById(Number(params.id))
    if (category.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this category')
      )
    }
    await this.categoryService.deleteCategory(Number(params.id))
    return response.ok(Response.success(null, 'Category deleted successfully'))
  }
}
