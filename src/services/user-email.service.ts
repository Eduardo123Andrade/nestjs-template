import { emailService } from './email.service'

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
  const html = `
    <h1>Olá ${data.userName},</h1>
    <p>Recebemos uma solicitação para redefinir sua senha.</p>
    <p>Use o código a seguir para redefinir sua senha: <strong>${data.token}</strong></p>
    <p>Este código expira em 1 hora.</p>
    <p>Se você não solicitou essa alteração, ignore este e-mail.</p>
  `

  return emailService.sendMail({
    to: data.userEmail,
    subject,
    html,
  })
}
