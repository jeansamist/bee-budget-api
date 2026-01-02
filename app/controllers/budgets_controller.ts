import { Response } from '#models/response'
import { BudgetService } from '#services/budget_service'
import { inject } from '@adonisjs/core'
import type { HttpContext } from '@adonisjs/core/http'
@inject()
export default class BudgetsController {
  constructor(protected budgetService: BudgetService) {}
  async updateMonthlyBudget({ auth, request, response }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const payload = request.body()
    const user = await this.budgetService.updateMonthlyBudget(userId, payload)
    return response.ok(Response.success(user, 'Monthly budget updated successfully'))
  }
  /**
   * Display a list of resource
   */
  async index({}: HttpContext) {}

  /**
   * Handle form submission for the create action
   */
  async store({ request }: HttpContext) {}

  /**
   * Show individual record
   */
  async show({ params }: HttpContext) {}

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request }: HttpContext) {}

  /**
   * Delete record
   */
  async destroy({ params }: HttpContext) {}
}
