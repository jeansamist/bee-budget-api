import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'
import CustomWalletType from './custom_wallet_type.js'
import User from './user.js'

export default class Wallet extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare balance: number

  @column()
  declare type: 'CASH' | 'BANK_ACCOUNT' | 'CREDIT_CARD' | 'DIGITAL_WALLET' | 'OTHER'

  @column()
  declare userId: number

  @column()
  declare customWalletTypeId: number | null

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @belongsTo(() => CustomWalletType)
  declare customWalletType: BelongsTo<typeof CustomWalletType>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
