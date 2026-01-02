/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

const AuthController = () => import('#controllers/auth_controller')
const BudgetsController = () => import('#controllers/budgets_controller')
const CustomWalletTypesController = () => import('#controllers/custom_wallet_types_controller')
const WalletsController = () => import('#controllers/wallets_controller')
const SavingsController = () => import('#controllers/savings_controller')
const TransactionsController = () => import('#controllers/transactions_controller')
import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
const CategoriesController = () => import('#controllers/categories_controller')

router.get('/', async () => {
  return {
    hello: 'world',
  }
})

router
  .group(() => {
    router
      .group(() => {
        router.post('/sign-up', [AuthController, 'signUp'])
        router.post('/sign-in', [AuthController, 'signIn'])
        router
          .group(() => {
            router.post('/logout', [AuthController, 'logout'])
            router.get('/profile', [AuthController, 'profile'])
          })
          .use(middleware.auth())
      })
      .prefix('/auth')
    router
      .group(() => {
        router.put('/monthly-budget', [BudgetsController, 'updateMonthlyBudget'])
      })
      .prefix('/budgets')
      .use(middleware.auth())
    router
      .resource('/custom-wallet-types', CustomWalletTypesController)
      .apiOnly()
      .use('*', middleware.auth())
    router.resource('/wallets', WalletsController).apiOnly().use('*', middleware.auth())
    router.resource('/savings', SavingsController).apiOnly().use('*', middleware.auth())
    router.resource('/categories', CategoriesController).apiOnly().use('*', middleware.auth())
    router.resource('/transactions', TransactionsController).apiOnly().use('*', middleware.auth())
  })
  .prefix('/api/v1')
