import { ENVIRONMENT } from '@/config'
import { emailService } from './email.service'
import jwt from 'jsonwebtoken'

interface SendActivationEmail {
  userName: string
  userEmail: string
  token: string
}

export const sendActivationEmail = async (data: SendActivationEmail): Promise<boolean> => {
  const subject = 'Ative sua conta'
  const html = `
    <h1>Olá ${data.userName},</h1>
    <p>Obrigado por se cadastrar em nossa plataforma.</p>
    <p>Para ativar sua conta, use o código: <strong>${data.token}</strong></p>
    <p>Este código expira em 24 horas.</p>
  `

  return emailService.sendMail({
    to: data.userEmail,
    subject,
    html,
  })
}

export const sendRecoverPasswordEmail = async (data: SendActivationEmail): Promise<boolean> => {
  const subject = 'Recuperação de senha'
  // TODO - validar com thaisa essa ideia ou gerar um jwt
  const jwtPayload = {
    token: data.token,
    email: data.userEmail,
    expiresIn: new Date(Date.now() + 3600000), // 1 hora
  }

  const token = jwt.sign(jwtPayload, ENVIRONMENT.JWT_SECRET, { expiresIn: '1h' })

  // const jwt = sign(jwtPayload, ENVIRONMENT.JWT_SECRET, { expiresIn: '1h' })
  const resetUrl = `${ENVIRONMENT.FRONTEND_URL}/authentication/recover-password?token=${token}`

  const html = `
    <h1>Olá ${data.userName},</h1>
    <p>Recebemos uma solicitação para redefinir sua senha.</p>
    <p>Clique no link abaixo para redefinir sua senha:</p>
    <p>
      <a href="${resetUrl}" style="
        background-color: #4CAF50;
        border: none;
        color: white;
        padding: 15px 32px;
        text-align: center;
        text-decoration: none;
        display: inline-block;
        font-size: 16px;
        margin: 4px 2px;
        cursor: pointer;
        border-radius: 4px;
      ">
        Redefinir Senha
      </a>
    </p>
    <p>Ou copie e cole o seguinte link no seu navegador:</p>
    <p><strong>${resetUrl}</strong></p>
    <p>Este link expira em 1 hora.</p>
    <p>Se você não solicitou essa alteração, ignore este e-mail.</p>
  `

  return emailService.sendMail({
    to: data.userEmail,
    subject,
    html,
  })
}
