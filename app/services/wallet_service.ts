import Wallet from '#models/wallet'
import { createWalletValidator, updateWalletValidator } from '#validators/wallet'
import { CustomWalletTypeService } from './custom_wallet_type_service.js'

export class WalletService extends CustomWalletTypeService {
  // Your code here

  async getWalletById(id: number) {
    const wallet = await Wallet.findOrFail(id)
    await wallet.load('customWalletType')
    return wallet
  }

  async createWallet(userId: number, payload: any) {
    const data = await createWalletValidator.validate(payload)
    const wallet = await Wallet.create({ ...data, userId })
    return wallet
  }

  async updateWallet(id: number, payload: any) {
    const wallet = await this.getWalletById(id)
    const data = await updateWalletValidator.validate(payload)
    wallet.merge(data)
    await wallet.save()
    return wallet
  }

  async deleteWallet(id: number) {
    const wallet = await this.getWalletById(id)
    await wallet.delete()
    return
  }

  async cashInWallet(id: number, amount: number) {
    const wallet = await this.getWalletById(id)
    wallet.balance += amount
    await wallet.save()
    return wallet
  }

  async cashOutWallet(id: number, amount: number) {
    const wallet = await this.getWalletById(id)
    if (wallet.balance < amount) {
      throw new Error('Insufficient balance in wallet')
    }
    wallet.balance -= amount
    await wallet.save()
    return wallet
  }
}
