import { registerAs } from '@nestjs/config'

export default registerAs('email', () => ({
  emailHost: String(process.env.EMAIL_HOST),
  emailPort: Number(process.env.EMAIL_PORT),
  emailSecure: Boolean(process.env.EMAIL_SECURE === 'true'),
  emailUser: String(process.env.EMAIL_USER),
  emailPassword: String(process.env.EMAIL_PASSWORD),
  emailFrom: String(process.env.EMAIL_FROM),
}))
