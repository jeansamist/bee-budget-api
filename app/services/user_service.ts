import User from '#models/user'
import { createUserValidator, updateUserValidator } from '#validators/user'

export class UserService {
  // Your code here
  async createUser(payload: any) {
    const data = await createUserValidator.validate(payload)
    const user = await User.create(data)
    return user
  }

  async getUserById(id: number) {
    const user = await User.findOrFail(id)
    return user
  }

  async updateUser(id: number, payload: any) {
    const user = await this.getUserById(id)
    const data = await updateUserValidator.validate(payload)
    user.merge(data)
    await user.save()
    return user
  }

  async deleteUser(id: number) {
    const user = await this.getUserById(id)
    await user.delete()
    return
  }

  async getCustomWalletTypes(id: number) {
    const user = await this.getUserById(id)
    await user.load('customWalletTypes')
    return user.customWalletTypes
  }

  async getWallets(id: number) {
    const user = await this.getUserById(id)
    await user.load('wallets', (walletQuery) => {
      walletQuery.preload('customWalletType')
    })
    return user.wallets
  }

  async getSavings(id: number) {
    const user = await this.getUserById(id)
    await user.load('savings')
    return user.savings
  }

  async getCategories(id: number) {
    const user = await this.getUserById(id)
    await user.load('categories')
    return user.categories
  }

  async getTransactions(id: number) {
    const user = await this.getUserById(id)
    await user.load('transactions')
    return user.transactions
  }
}
