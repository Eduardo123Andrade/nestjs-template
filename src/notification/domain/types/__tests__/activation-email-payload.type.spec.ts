import type { ActivationEmailPayload } from '../activation-email-payload.type'

describe('ActivationEmailPayload Type', () => {
  describe('Type Structure', () => {
    it('should accept valid activation email payload', () => {
      const validPayload: ActivationEmailPayload = {
        userName: 'John Doe',
        email: 'john.doe@example.com',
        token: 'abc123',
      }

      expect(validPayload).toBeDefined()
      expect(validPayload.userName).toBe('John Doe')
      expect(validPayload.email).toBe('john.doe@example.com')
      expect(validPayload.token).toBe('abc123')
    })

    it('should have userName property', () => {
      const payload: ActivationEmailPayload = {
        userName: 'Jane Smith',
        email: 'jane@example.com',
        token: 'token123',
      }

      expect(payload).toHaveProperty('userName')
      expect(typeof payload.userName).toBe('string')
    })

    it('should have email property', () => {
      const payload: ActivationEmailPayload = {
        userName: 'Test User',
        email: 'test@example.com',
        token: 'testtoken',
      }

      expect(payload).toHaveProperty('email')
      expect(typeof payload.email).toBe('string')
    })

    it('should have token property', () => {
      const payload: ActivationEmailPayload = {
        userName: 'User',
        email: 'user@example.com',
        token: '123456',
      }

      expect(payload).toHaveProperty('token')
      expect(typeof payload.token).toBe('string')
    })

    it('should accept payload with all required fields', () => {
      const payload: ActivationEmailPayload = {
        userName: 'Complete User',
        email: 'complete@example.com',
        token: 'completetoken',
      }

      const keys = Object.keys(payload)

      expect(keys).toContain('userName')
      expect(keys).toContain('email')
      expect(keys).toContain('token')
      expect(keys).toHaveLength(3)
    })
  })

  describe('Type Usage', () => {
    it('should be used in function parameters', () => {
      const processActivationEmail = (
        payload: ActivationEmailPayload
      ): string => {
        return `Sending activation email to ${payload.email} for ${payload.userName} with token ${payload.token}`
      }

      const result = processActivationEmail({
        userName: 'Test User',
        email: 'test@example.com',
        token: 'abc123',
      })

      expect(result).toContain('test@example.com')
      expect(result).toContain('Test User')
      expect(result).toContain('abc123')
    })

    it('should be used in return types', () => {
      const createActivationPayload = (
        userName: string,
        email: string,
        token: string
      ): ActivationEmailPayload => {
        return {
          userName,
          email,
          token,
        }
      }

      const result = createActivationPayload(
        'John Doe',
        'john@example.com',
        'token123'
      )

      expect(result).toEqual({
        userName: 'John Doe',
        email: 'john@example.com',
        token: 'token123',
      })
    })
  })
})
