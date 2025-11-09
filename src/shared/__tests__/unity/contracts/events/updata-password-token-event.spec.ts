import { RecoverPasswordTokenEvent } from 'src/shared/contracts'

describe('RecoverPasswordTokenEvent Contract', () => {
  it('should be defined', () => {
    expect(RecoverPasswordTokenEvent).toBeDefined()
  })

  it('should correctly construct the event payload', () => {
    const email = 'new@user.com'
    const name = 'Alice'
    const token = 'xyz-token'

    const event = new RecoverPasswordTokenEvent(email, name, token)

    expect(event).toBeInstanceOf(RecoverPasswordTokenEvent)
    expect(event.email).toBe(email)
    expect(event.token).toBe(token)
  })
})
