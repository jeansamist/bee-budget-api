import CustomWalletType from '#models/custom_wallet_type'
import {
  createCustomWalletTypeValidator,
  updateCustomWalletTypeValidator,
} from '#validators/custom_wallet_type'

export class CustomWalletTypeService {
  // Your code here
  async createCustomWalletType(userId: number, payload: any) {
    // Implementation for creating a custom wallet type
    const data = await createCustomWalletTypeValidator.validate(payload)
    const customWalletType = await CustomWalletType.create({ ...data, userId })
    return customWalletType
  }
  async deleteCustomWalletType(id: number) {
    const customWalletType = await CustomWalletType.findOrFail(id)
    await customWalletType.delete()
    return
  }

  async updateCustomWalletType(id: number, payload: any) {
    const customWalletType = await CustomWalletType.findOrFail(id)
    const data = await updateCustomWalletTypeValidator.validate(payload)
    customWalletType.merge(data)
    await customWalletType.save()
    return customWalletType
  }

  async getCustomWalletTypeById(id: number) {
    const customWalletType = await CustomWalletType.findOrFail(id)
    return customWalletType
  }
}
