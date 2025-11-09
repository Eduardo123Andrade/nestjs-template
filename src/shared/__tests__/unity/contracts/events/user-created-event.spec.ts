import { UserCreatedEvent } from 'src/shared/contracts'

describe('UserCreatedEvent Contract', () => {
  it('should be defined', () => {
    expect(UserCreatedEvent).toBeDefined()
  })
  it('should correctly construct the event payload', () => {
    const userId = 'test-uuid'
    const email = 'new@user.com'
    const name = 'Alice'
    const token = 'xyz-token'

    const event = new UserCreatedEvent(userId, email, name, token)

    expect(event).toBeInstanceOf(UserCreatedEvent)
    expect(event.userId).toBe(userId)
    expect(event.email).toBe(email)
    expect(event.activationToken).toBe(token)
  })

  // Opcional: Você pode tentar simular a imutabilidade aqui.
})
