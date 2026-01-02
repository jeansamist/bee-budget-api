import { Response } from '#models/response'
import { TransactionService } from '#services/transaction_service'
import { UserService } from '#services/user_service'
import { inject } from '@adonisjs/core'
import type { HttpContext } from '@adonisjs/core/http'
@inject()
export default class TransactionsController {
  constructor(
    protected userService: UserService,
    protected transactionService: TransactionService
  ) {}
  /**
   * Display a list of resource
   */
  async index({ response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const transactions = await this.userService.getTransactions(userId)
    return response.ok(Response.success(transactions, 'Transactions fetched successfully'))
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const payload = request.body()
    const transaction = await this.transactionService.createTransaction({ ...payload, userId })
    return response.ok(Response.success(transaction, 'Transaction created successfully'))
  }

  /**
   * Show individual record
   */
  async show({ params, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const transaction = await this.transactionService.getTransactionById(Number(params.id))
    if (transaction.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this transaction')
      )
    }
    return response.ok(Response.success(transaction, 'Transaction fetched successfully'))
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const payload = request.body()
    const transaction = await this.transactionService.getTransactionById(Number(params.id))
    if (transaction.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this transaction')
      )
    }
    const updatedTransaction = await this.transactionService.updateTransaction(
      Number(params.id),
      payload
    )
    return response.ok(Response.success(updatedTransaction, 'Transaction updated successfully'))
  }

  /**
   * Delete record
   */
  async destroy({ params, response, auth }: HttpContext) {
    const { id: userId } = auth.getUserOrFail()
    const transaction = await this.transactionService.getTransactionById(Number(params.id))
    if (transaction.userId !== userId) {
      return response.unauthorized(
        Response.failure(null, 'You are not authorized to access this transaction')
      )
    }
    await this.transactionService.deleteTransaction(Number(params.id))
    return response.ok(Response.success(null, 'Transaction deleted successfully'))
  }
}
