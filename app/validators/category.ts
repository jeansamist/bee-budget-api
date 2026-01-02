import vine from '@vinejs/vine'

export const createCategoryValidator = vine.compile(
  vine.object({
    name: vine.string().minLength(1).maxLength(255),
    description: vine.string().optional().nullable(),
    type: vine.enum(['income', 'expense']),
  })
)

export const updateCategoryValidator = vine.compile(
  vine.object({
    name: vine.string().minLength(1).maxLength(255).optional(),
    description: vine.string().optional().nullable(),
    type: vine.enum(['income', 'expense']).optional(),
  })
)
