import { Response } from '#models/response'
import { AuthService } from '#services/auth_service'
import { inject } from '@adonisjs/core'
import type { HttpContext } from '@adonisjs/core/http'
@inject()
export default class AuthController {
  constructor(protected authService: AuthService) {}

  async signUp({ request, auth, response }: HttpContext) {
    const payload = request.body()
    const { token } = await this.authService.signUp(payload, auth)
    return response.ok(Response.success(token.toJSON(), 'User signed up successfully'))
  }

  async signIn({ request, auth, response }: HttpContext) {
    const payload = request.body()
    const { token } = await this.authService.signIn(payload, auth)
    return response.ok(Response.success(token.toJSON(), 'User signed in successfully'))
  }

  async profile({ auth, response }: HttpContext) {
    const user = auth.user!
    return response.ok(Response.success(user, 'User profile fetched successfully'))
  }

  async logout({ auth, response }: HttpContext) {
    await this.authService.deleteAccessToken(auth)
    return response.ok(Response.success(null, 'User logged out successfully'))
  }
}
