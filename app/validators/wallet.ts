import vine from '@vinejs/vine'

export const createWalletValidator = vine.compile(
  vine.object({
    name: vine.string().minLength(1).maxLength(255),
    balance: vine.number().min(0),
    type: vine.enum(['CASH', 'BANK_ACCOUNT', 'CREDIT_CARD', 'DIGITAL_WALLET', 'OTHER']),
    customWalletTypeId: vine.number().optional(),
  })
)

export const updateWalletValidator = vine.compile(
  vine.object({
    name: vine.string().minLength(1).maxLength(255).optional(),
    balance: vine.number().min(0).optional(),
    type: vine.enum(['CASH', 'BANK_ACCOUNT', 'CREDIT_CARD', 'DIGITAL_WALLET', 'OTHER']).optional(),
    customWalletTypeId: vine.number().optional(),
  })
)
