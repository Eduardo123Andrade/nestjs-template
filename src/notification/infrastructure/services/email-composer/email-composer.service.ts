import { Injectable } from '@nestjs/common'
import { ActivationEmailPayload } from 'src/notification/domain/types'
import { RecoverPasswordTokenEvent } from 'src/shared/contracts'

@Injectable()
export class EmailComposerService {
  private generateActivationEmail(payload: ActivationEmailPayload) {
    const subject = 'Ative sua conta'
    const htmlBody = `
    <h1>Olá ${payload.userName},</h1>
    <p>Obrigado por se cadastrar em nossa plataforma.</p>
    <p>Para ativar sua conta, use o código: <strong>${payload.token}</strong></p>
    <p>Este código expira em 24 horas.</p>
  `

    return { subject, htmlBody }
  }
  public composeActivationEmail(payload: ActivationEmailPayload) {
    return this.generateActivationEmail(payload)
  }

  public composeResendActivationToken(payload: ActivationEmailPayload) {
    return this.generateActivationEmail(payload)
  }

  public composeRequestPasswordToken(payload: RecoverPasswordTokenEvent) {
    const subject = 'Atualize sua senha'

    const htmlBody = `
    <h1>Olá ${payload.name},</h1>
    <p>Você solicitou a mudança de senha</p>
    <p>Para para mudar sua senha, use o código: <strong>${payload.token}</strong></p>
    <p>Este código expira em 24 horas.</p>
    <p>Caso não tenha feito isso, ignore esse email</p>
  `
    return { subject, htmlBody }
  }
}
