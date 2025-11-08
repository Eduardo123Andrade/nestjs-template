import type { SendEmailPayload } from '../send-email-payload.type'

describe('SendEmailPayload Interface', () => {
  describe('Interface Structure', () => {
    it('should accept valid send email payload', () => {
      const validPayload: SendEmailPayload = {
        to: 'recipient@example.com',
        subject: 'Test Subject',
        htmlBody: '<h1>Test Email</h1>',
      }

      expect(validPayload).toBeDefined()
      expect(validPayload.to).toBe('recipient@example.com')
      expect(validPayload.subject).toBe('Test Subject')
      expect(validPayload.htmlBody).toBe('<h1>Test Email</h1>')
    })

    it('should have to property', () => {
      const payload: SendEmailPayload = {
        to: 'test@example.com',
        subject: 'Subject',
        htmlBody: 'Body',
      }

      expect(payload).toHaveProperty('to')
      expect(typeof payload.to).toBe('string')
    })

    it('should have subject property', () => {
      const payload: SendEmailPayload = {
        to: 'user@example.com',
        subject: 'Important Message',
        htmlBody: '<p>Content</p>',
      }

      expect(payload).toHaveProperty('subject')
      expect(typeof payload.subject).toBe('string')
    })

    it('should have htmlBody property', () => {
      const payload: SendEmailPayload = {
        to: 'contact@example.com',
        subject: 'Newsletter',
        htmlBody: '<html><body>Newsletter content</body></html>',
      }

      expect(payload).toHaveProperty('htmlBody')
      expect(typeof payload.htmlBody).toBe('string')
    })

    it('should accept payload with all required fields', () => {
      const payload: SendEmailPayload = {
        to: 'complete@example.com',
        subject: 'Complete Email',
        htmlBody: '<div>Complete HTML body</div>',
      }

      const keys = Object.keys(payload)

      expect(keys).toContain('to')
      expect(keys).toContain('subject')
      expect(keys).toContain('htmlBody')
      expect(keys).toHaveLength(3)
    })
  })

  describe('Interface Usage', () => {
    it('should be used in function parameters', () => {
      const sendEmail = (payload: SendEmailPayload): boolean => {
        return (
          !!payload.to && !!payload.subject && !!payload.htmlBody.length > 0
        )
      }

      const result = sendEmail({
        to: 'test@example.com',
        subject: 'Test',
        htmlBody: '<p>Test</p>',
      })

      expect(result).toBe(true)
    })

    it('should be used in return types', () => {
      const createEmailPayload = (
        to: string,
        subject: string,
        htmlBody: string
      ): SendEmailPayload => {
        return {
          to,
          subject,
          htmlBody,
        }
      }

      const result = createEmailPayload(
        'user@example.com',
        'Welcome',
        '<h1>Welcome to our platform</h1>'
      )

      expect(result).toEqual({
        to: 'user@example.com',
        subject: 'Welcome',
        htmlBody: '<h1>Welcome to our platform</h1>',
      })
    })

    it('should accept HTML body with complex markup', () => {
      const payload: SendEmailPayload = {
        to: 'customer@example.com',
        subject: 'Order Confirmation',
        htmlBody: `
          <html>
            <head><title>Order Confirmation</title></head>
            <body>
              <h1>Thank you for your order</h1>
              <p>Order #12345</p>
              <ul>
                <li>Item 1</li>
                <li>Item 2</li>
              </ul>
            </body>
          </html>
        `,
      }

      expect(payload.htmlBody).toContain('<html>')
      expect(payload.htmlBody).toContain('<ul>')
      expect(payload.htmlBody).toContain('Order #12345')
    })

    it('should accept multiple recipients format', () => {
      const payload: SendEmailPayload = {
        to: 'user1@example.com, user2@example.com',
        subject: 'Group Message',
        htmlBody: '<p>Message to multiple recipients</p>',
      }

      expect(payload.to).toContain(',')
      expect(payload.to.split(',')).toHaveLength(2)
    })
  })

  describe('Real-world Scenarios', () => {
    it('should handle activation email payload', () => {
      const payload: SendEmailPayload = {
        to: 'newuser@example.com',
        subject: 'Activate your account',
        htmlBody:
          '<p>Click here to activate: <a href="https://example.com/activate?token=abc123">Activate</a></p>',
      }

      expect(payload.subject).toContain('Activate')
      expect(payload.htmlBody).toContain('token=abc123')
    })

    it('should handle password reset email payload', () => {
      const payload: SendEmailPayload = {
        to: 'user@example.com',
        subject: 'Reset your password',
        htmlBody:
          '<p>Reset token: <strong>xyz789</strong></p><p>Valid for 1 hour</p>',
      }

      expect(payload.subject).toContain('Reset')
      expect(payload.htmlBody).toContain('xyz789')
      expect(payload.htmlBody).toContain('Valid for 1 hour')
    })
  })
})
