import { isValidUuidV7 } from 'src/shared/utilities'
import { RecoverPasswordToken } from 'src/auth/domain/entities'

describe('RecoverPasswordToken Entity', () => {
  it('should create a valid RecoverPasswordToken', () => {
    const userId = 'user-uuid-123'
    const tokenEntity = RecoverPasswordToken.create(userId)

    const isValidUUID = isValidUuidV7(tokenEntity.id)
    expect(tokenEntity).toBeDefined()
    expect(isValidUUID).toBeTruthy()
    expect(tokenEntity.userId).toBe(userId)
    expect(tokenEntity.token).toBeGreaterThanOrEqual(100000)
    expect(tokenEntity.token).toBeLessThanOrEqual(999999)
    expect(tokenEntity.expiresAt).toBeInstanceOf(Date)
  })

  it('should set the correct expiration time', () => {
    const userId = 'user-uuid-123'
    const expiresInMinutes = 15
    const beforeCreation = new Date()
    const tokenEntity = RecoverPasswordToken.create(userId, expiresInMinutes)
    const afterCreation = new Date()

    expect(tokenEntity.expiresAt.getMinutes()).toBe(
      (beforeCreation.getMinutes() + expiresInMinutes) % 60
    )
    expect(tokenEntity.expiresAt.getTime()).toBeGreaterThanOrEqual(
      beforeCreation.getTime()
    )
    expect(tokenEntity.expiresAt.getTime()).toBeLessThanOrEqual(
      afterCreation.getTime() + expiresInMinutes * 60 * 1000
    )
  })

  it('should default expiration time to 15 minutes if not specified', () => {
    const userId = 'user-uuid-123'
    const beforeCreation = new Date()
    const tokenEntity = RecoverPasswordToken.create(userId)
    const afterCreation = new Date()

    expect(tokenEntity.expiresAt.getMinutes()).toBe(
      (beforeCreation.getMinutes() + 15) % 60
    )
    expect(tokenEntity.expiresAt.getTime()).toBeGreaterThanOrEqual(
      beforeCreation.getTime()
    )
    expect(tokenEntity.expiresAt.getTime()).toBeLessThanOrEqual(
      afterCreation.getTime() + 24 * 60 * 60 * 1000
    )
  })

  describe('fromPersistence', () => {
    it('should create an RecoverPasswordToken from persistence data', () => {
      const persistenceData = {
        id: 'token-uuid-123',
        token: 123456,
        userId: 'user-uuid-123',
        expiresAt: new Date(Date.now() + 3600 * 1000), // 1 hour from now
      }

      const tokenEntity = RecoverPasswordToken.fromPersistence(persistenceData)

      expect(tokenEntity).toBeDefined()
      expect(tokenEntity.id).toBe(persistenceData.id)
      expect(tokenEntity.token).toBe(persistenceData.token)
      expect(tokenEntity.userId).toBe(persistenceData.userId)
      expect(tokenEntity.expiresAt).toEqual(persistenceData.expiresAt)
    })
  })
})
