import User from '#models/user'
import { signInValidator } from '#validators/auth'
import { Authenticator } from '@adonisjs/auth'
import { Authenticators } from '@adonisjs/auth/types'
import { inject } from '@adonisjs/core'
import { UserService } from './user_service.js'

@inject()
export class AuthService {
  // Your code here
  constructor(protected userService: UserService) {}

  private async generateAccessToken(user: User, auth: Authenticator<Authenticators>) {
    return await auth.use('api').createToken(user, ['*'], { expiresIn: '30d' })
  }
  async deleteAccessToken(auth: Authenticator<Authenticators>) {
    return await auth.use('api').invalidateToken()
  }

  async signUp(data: any, auth: Authenticator<Authenticators>) {
    const user = await this.userService.createUser(data)
    const token = await this.generateAccessToken(user, auth)
    return { user, token }
  }

  async signIn(payload: any, auth: Authenticator<Authenticators>) {
    const data = await signInValidator.validate(payload)
    const user = await User.verifyCredentials(data.email, data.password)
    const token = await this.generateAccessToken(user, auth)
    return { user, token }
  }
}
