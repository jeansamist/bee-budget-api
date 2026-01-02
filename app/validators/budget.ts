import vine from '@vinejs/vine'

export const updateMonthlyBudgetValidator = vine.compile(
  vine.object({
    amount: vine.number().min(0).optional(),
  })
)
