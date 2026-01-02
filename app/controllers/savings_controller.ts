import { Response } from '#models/response'
import { SavingService } from '#services/saving_service'
import { UserService } from '#services/user_service'
import { inject } from '@adonisjs/core'
import type { HttpContext } from '@adonisjs/core/http'
@inject()
export default class SavingsController {
  constructor(
    protected userService: UserService,
    protected savingService: SavingService
  ) {}
  /**
   * Display a list of resource
   */
  async index({ response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const savings = await this.userService.getSavings(userId)
    return response.ok(Response.success(savings, 'Savings fetched successfully'))
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const payload = request.body()
    const saving = await this.savingService.createSaving(userId, payload)
    return response.ok(Response.success(saving, 'Saving created successfully'))
  }

  /**
   * Show individual record
   */
  async show({ params, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const saving = await this.savingService.getSavingById(Number(params.id))
    if (saving.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this saving')
      )
    }
    return response.ok(Response.success(saving, 'Saving fetched successfully'))
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const payload = request.body()
    const saving = await this.savingService.getSavingById(Number(params.id))
    if (saving.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this saving')
      )
    }
    const updatedSaving = await this.savingService.updateSaving(Number(params.id), payload)
    return response.ok(Response.success(updatedSaving, 'Saving updated successfully'))
  }

  /**
   * Delete record
   */
  async destroy({ params, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const saving = await this.savingService.getSavingById(Number(params.id))
    if (saving.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this saving')
      )
    }
    await this.savingService.deleteSaving(Number(params.id))
    return response.ok(Response.success(null, 'Saving deleted successfully'))
  }
}
