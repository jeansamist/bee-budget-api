import vine from '@vinejs/vine'
import { DateTime } from 'luxon'

export const createSavingValidator = vine.compile(
  vine.object({
    name: vine.string().minLength(1).maxLength(255),
    targetAmount: vine.number().min(0),
    targetDate: vine
      .string()
      .transform((value) => {
        const dateTime = DateTime.fromISO(value)
        if (!dateTime.isValid) {
          throw new Error('Invalid date format. Expected ISO 8601 format.')
        }
        return dateTime
      })
      .optional(),
    description: vine.string().optional(),
  })
)

export const updateSavingValidator = vine.compile(
  vine.object({
    name: vine.string().minLength(1).maxLength(255).optional(),
    targetAmount: vine.number().min(0).optional(),
    targetDate: vine
      .string()
      .transform((value) => {
        const dateTime = DateTime.fromISO(value)
        if (!dateTime.isValid) {
          throw new Error('Invalid date format. Expected ISO 8601 format.')
        }
        return dateTime
      })
      .optional(),
    currentAmount: vine.number().min(0).optional(),
    description: vine.string().optional(),
  })
)
