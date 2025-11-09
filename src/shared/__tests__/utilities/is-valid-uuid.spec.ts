import { isValidUuidV7 } from 'src/shared/utilities'

describe('isValidUuid', () => {
  describe('isValidUuidV7', () => {
    it('should return true if receive a valid uuid', () => {
      const uuid = '0199abd2-d6dc-74e0-912f-a0f8ca9ffe4b'
      const response = isValidUuidV7(uuid)

      expect(response).toBeTruthy()
    })

    it('should return false if receive a invalid uuid', () => {
      const uuid = 'invalid uuid'
      const response = isValidUuidV7(uuid)

      expect(response).toBeFalsy()
    })
  })
})
