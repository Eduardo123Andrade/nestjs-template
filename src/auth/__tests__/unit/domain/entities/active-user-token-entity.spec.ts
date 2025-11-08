import { isValidUuidV7 } from 'src/shared/utilities'
import { ActiveUserToken } from 'src/auth/domain/entities'

describe('ActiveUserToken Entity', () => {
  it('should create a valid ActiveUserToken', () => {
    const userId = 'user-uuid-123'
    const tokenEntity = ActiveUserToken.create(userId)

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
    const expiresInHours = 2
    const beforeCreation = new Date()
    const tokenEntity = ActiveUserToken.create(userId, expiresInHours)
    const afterCreation = new Date()

    expect(tokenEntity.expiresAt.getHours()).toBe(
      (beforeCreation.getHours() + expiresInHours) % 24
    )
    expect(tokenEntity.expiresAt.getTime()).toBeGreaterThanOrEqual(
      beforeCreation.getTime()
    )
    expect(tokenEntity.expiresAt.getTime()).toBeLessThanOrEqual(
      afterCreation.getTime() + expiresInHours * 60 * 60 * 1000
    )
  })

  it('should default expiration time to 24 hours if not specified', () => {
    const userId = 'user-uuid-123'
    const beforeCreation = new Date()
    const tokenEntity = ActiveUserToken.create(userId)
    const afterCreation = new Date()

    expect(tokenEntity.expiresAt.getHours()).toBe(
      (beforeCreation.getHours() + 24) % 24
    )
    expect(tokenEntity.expiresAt.getTime()).toBeGreaterThanOrEqual(
      beforeCreation.getTime()
    )
    expect(tokenEntity.expiresAt.getTime()).toBeLessThanOrEqual(
      afterCreation.getTime() + 24 * 60 * 60 * 1000
    )
  })

  describe('fromPersistence', () => {
    it('should create an ActiveUserToken from persistence data', () => {
      const persistenceData = {
        id: 'token-uuid-123',
        token: 123456,
        userId: 'user-uuid-123',
        expiresAt: new Date(Date.now() + 3600 * 1000), // 1 hour from now
      }

      const tokenEntity = ActiveUserToken.fromPersistence(persistenceData)

      expect(tokenEntity).toBeDefined()
      expect(tokenEntity.id).toBe(persistenceData.id)
      expect(tokenEntity.token).toBe(persistenceData.token)
      expect(tokenEntity.userId).toBe(persistenceData.userId)
      expect(tokenEntity.expiresAt).toEqual(persistenceData.expiresAt)
    })
  })
})
