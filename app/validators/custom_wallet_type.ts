import vine from '@vinejs/vine'

export const createCustomWalletTypeValidator = vine.compile(
  vine.object({
    name: vine.string().minLength(1).maxLength(255),
    description: vine.string().optional(),
  })
)

export const updateCustomWalletTypeValidator = vine.compile(
  vine.object({
    name: vine.string().minLength(1).maxLength(255).optional(),
    description: vine.string().optional(),
  })
)
