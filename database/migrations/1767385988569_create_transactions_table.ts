import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'transactions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('title').notNullable()
      table.text('description').nullable()
      table.integer('amount').notNullable()
      table.enum('type', ['income', 'expense']).notNullable() // e.g., 'income' or 'expense'
      table.integer('user_id').unsigned().references('users.id').onDelete('CASCADE').notNullable()
      table.integer('wallet_id').unsigned().references('wallets.id').onDelete('CASCADE').nullable()
      table.integer('saving_id').unsigned().references('savings.id').onDelete('CASCADE').nullable()
      table
        .integer('category_id')
        .unsigned()
        .references('categories.id')
        .onDelete('SET NULL')
        .notNullable()
      table.timestamp('transaction_date').notNullable()
      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
