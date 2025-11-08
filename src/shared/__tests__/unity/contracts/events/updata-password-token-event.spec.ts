import { UpdatePasswordTokenEvent } from 'src/shared/contracts'

describe('UpdatePasswordTokenEvent Contract', () => {
  it('should be defined', () => {
    expect(UpdatePasswordTokenEvent).toBeDefined()
  })

  it('should correctly construct the event payload', () => {
    const email = 'new@user.com'
    const name = 'Alice'
    const token = 'xyz-token'

    const event = new UpdatePasswordTokenEvent(email, name, token)

    expect(event).toBeInstanceOf(UpdatePasswordTokenEvent)
    expect(event.email).toBe(email)
    expect(event.token).toBe(token)
  })
})
