import { SendEmailPayload } from '../types'

export const EMAIL_SERVICE_TOKEN = Symbol('IEmailService')

export interface IEmailService {
  send(payload: SendEmailPayload): Promise<void>
}
