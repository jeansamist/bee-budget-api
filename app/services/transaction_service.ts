import Transaction from '#models/transaction'
import { createTransactionValidator } from '#validators/transaction'
import { inject } from '@adonisjs/core'
import { SavingService } from './saving_service.js'
import { WalletService } from './wallet_service.js'
@inject()
export class TransactionService {
  // Your code here
  constructor(
    protected walletService: WalletService,
    protected savingService: SavingService
  ) {}
  async getTransactionById(id: number) {
    // Implementation for retrieving a transaction by ID
    const transaction = await Transaction.findOrFail(id)
    return transaction
  }

  async createTransaction(payload: any) {
    // Implementation for creating a new transaction
    const data = await createTransactionValidator.validate(payload)
    const transaction = await Transaction.create(data)
    if (transaction.walletId) {
      if (transaction.type === 'income') {
        await this.walletService.cashInWallet(transaction.walletId, transaction.amount)
      } else if (transaction.type === 'expense') {
        await this.walletService.cashOutWallet(transaction.walletId, transaction.amount)
      }
    }

    if (transaction.savingId) {
      if (transaction.type === 'income') {
        await this.savingService.contributeToSaving(transaction.savingId, transaction.amount)
      } else if (transaction.type === 'expense') {
        await this.savingService.withdrawFromSaving(transaction.savingId, transaction.amount)
      }
    }
    return transaction
  }

  async deleteTransaction(id: number) {
    // Implementation for deleting a transaction by ID
    const transaction = await Transaction.findOrFail(id)
    await transaction.delete()
    return { message: 'Transaction deleted successfully' }
  }

  async updateTransaction(id: number, payload: any) {
    // Implementation for updating a transaction by ID
    const transaction = await Transaction.findOrFail(id)
    const data = await createTransactionValidator.validate(payload)
    transaction.merge(data)
    await transaction.save()
    return transaction
  }
}
