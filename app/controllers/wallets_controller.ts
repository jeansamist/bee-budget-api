import { Response } from '#models/response'
import { UserService } from '#services/user_service'
import { WalletService } from '#services/wallet_service'
import { inject } from '@adonisjs/core'
import type { HttpContext } from '@adonisjs/core/http'
@inject()
export default class WalletsController {
  constructor(
    protected userService: UserService,
    protected walletService: WalletService
  ) {}
  /**
   * Display a list of resource
   */
  async index({ response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const wallets = await this.userService.getWallets(userId)
    return response.ok(Response.success(wallets, 'Wallets fetched successfully'))
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const payload = request.body()
    const wallet = await this.walletService.createWallet(userId, payload)
    return response.ok(Response.success(wallet, 'Wallet created successfully'))
  }

  /**
   * Show individual record
   */
  async show({ params, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const wallet = await this.walletService.getWalletById(Number(params.id))
    if (wallet.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this wallet')
      )
    }
    return response.ok(Response.success(wallet, 'Wallet fetched successfully'))
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const payload = request.body()
    const wallet = await this.walletService.getWalletById(Number(params.id))
    if (wallet.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this wallet')
      )
    }
    const updatedWallet = await this.walletService.updateWallet(Number(params.id), payload)
    return response.ok(Response.success(updatedWallet, 'Wallet updated successfully'))
  }

  /**
   * Delete record
   */
  async destroy({ params, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const wallet = await this.walletService.getWalletById(Number(params.id))
    if (wallet.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this wallet')
      )
    }
    await this.walletService.deleteWallet(Number(params.id))
    return response.ok(Response.success(null, 'Wallet deleted successfully'))
  }
}
