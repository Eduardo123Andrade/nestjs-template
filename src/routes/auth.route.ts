import { FastifyInstance } from 'fastify'
import { AuthController } from '@/controllers'

export const authRouter = (app: FastifyInstance) => {
  app.post('/sign-in', (req, res) => AuthController.login(req, res, app))
  app.post('/sign-up', AuthController.signUp)
  app.post('/resend-activation-token', AuthController.resendActiveToken)
  app.get('/validate-token', AuthController.validateToken)
  app.post('/verify-exists-user-by-email', AuthController.verifyExistsUserByEmail)
  app.post('/recover-password', AuthController.recoverPassword)
}
