import Saving from '#models/saving'
import { createSavingValidator } from '#validators/saving'

export class SavingService {
  // Your code here
  async getSavingById(id: number) {
    // Implementation for getting a saving by ID
    const saving = await Saving.findOrFail(id)
    return saving
  }

  async createSaving(userId: number, payload: any) {
    // Implementation for creating a saving
    const data = await createSavingValidator.validate(payload)
    const saving = await Saving.create({ ...data, userId, currentAmount: 0 })
    return saving
  }

  async deleteSaving(id: number) {
    const saving = await this.getSavingById(id)
    await saving.delete()
    return
  }

  async updateSaving(id: number, payload: any) {
    const saving = await this.getSavingById(id)
    const data = await createSavingValidator.validate(payload)
    saving.merge(data)
    await saving.save()
    return saving
  }

  async contributeToSaving(id: number, amount: number) {
    const saving = await this.getSavingById(id)
    saving.currentAmount += amount
    await saving.save()
    return saving
  }

  async withdrawFromSaving(id: number, amount: number) {
    const saving = await this.getSavingById(id)
    if (saving.currentAmount < amount) {
      throw new Error('Insufficient balance in saving')
    }
    saving.currentAmount -= amount
    await saving.save()
    return saving
  }
}
