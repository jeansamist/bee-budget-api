import { Response } from '#models/response'
import { CustomWalletTypeService } from '#services/custom_wallet_type_service'
import { UserService } from '#services/user_service'
import { inject } from '@adonisjs/core'
import type { HttpContext } from '@adonisjs/core/http'
@inject()
export default class CustomWalletTypesController {
  constructor(
    protected userService: UserService,
    protected customWalletTypeService: CustomWalletTypeService
  ) {}
  /**
   * Display a list of resource
   */
  async index({ response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const customWalletTypes = await this.userService.getCustomWalletTypes(userId)
    return response.ok(
      Response.success(customWalletTypes, 'Custom wallet types fetched successfully')
    )
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const payload = request.body()
    const customWalletType = await this.customWalletTypeService.createCustomWalletType(
      userId,
      payload
    )
    return response.ok(
      Response.success(customWalletType, 'Custom wallet type created successfully')
    )
  }

  /**
   * Show individual record
   */
  async show({ params, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const customWalletType = await this.customWalletTypeService.getCustomWalletTypeById(
      Number(params.id)
    )
    if (customWalletType.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this custom wallet type')
      )
    }
    return response.ok(
      Response.success(customWalletType, 'Custom wallet type fetched successfully')
    )
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const payload = request.body()
    const customWalletType = await this.customWalletTypeService.getCustomWalletTypeById(
      Number(params.id)
    )
    if (customWalletType.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this custom wallet type')
      )
    }
    const updatedCustomWalletType = await this.customWalletTypeService.updateCustomWalletType(
      Number(params.id),
      payload
    )
    return response.ok(
      Response.success(updatedCustomWalletType, 'Custom wallet type updated successfully')
    )
  }

  /**
   * Delete record
   */
  async destroy({ params, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const customWalletType = await this.customWalletTypeService.getCustomWalletTypeById(
      Number(params.id)
    )
    if (customWalletType.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this custom wallet type')
      )
    }
    await this.customWalletTypeService.deleteCustomWalletType(Number(params.id))
    return response.ok(Response.success(null, 'Custom wallet type deleted successfully'))
  }
}
