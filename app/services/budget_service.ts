import { updateMonthlyBudgetValidator } from '#validators/budget'
import { inject } from '@adonisjs/core'
import { UserService } from './user_service.js'

@inject()
export class BudgetService {
  // Your code here
  constructor(protected userService: UserService) {}
  async updateMonthlyBudget(userId: number, payload: any) {
    const user = await this.userService.getUserById(userId)
    const data = await updateMonthlyBudgetValidator.validate(payload)
    user.merge({ budget: data.amount })
    await user.save()
    return user
  }
}
