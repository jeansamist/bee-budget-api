import vine from '@vinejs/vine'
import { DateTime } from 'luxon'

export const createTransactionValidator = vine.compile(
  vine.object({
    title: vine.string().minLength(1).maxLength(255),
    description: vine.string().nullable(),
    amount: vine.number().min(0),
    type: vine.enum(['income', 'expense'] as const),
    walletId: vine.number().positive().nullable(),
    savingId: vine.number().positive().nullable(),
    categoryId: vine.number().positive(),
    transactionDate: vine.string().transform((value) => {
      const dateTime = DateTime.fromISO(value)
      if (!dateTime.isValid) {
        throw new Error('Invalid date format. Expected ISO 8601 format.')
      }
      return dateTime
    }),
  })
)

export const updateTransactionValidator = vine.compile(
  vine.object({
    title: vine.string().minLength(1).maxLength(255).optional(),
    description: vine.string().nullable().optional(),
    amount: vine.number().min(0).optional(),
    type: vine.enum(['income', 'expense'] as const).optional(),
    walletId: vine.number().positive().nullable().optional(),
    savingId: vine.number().positive().nullable().optional(),
    categoryId: vine.number().positive().optional(),
    transactionDate: vine
      .string()
      .transform((value) => {
        const dateTime = DateTime.fromISO(value)
        if (!dateTime.isValid) {
          throw new Error('Invalid date format. Expected ISO 8601 format.')
        }
        return dateTime
      })
      .optional(),
  })
)
