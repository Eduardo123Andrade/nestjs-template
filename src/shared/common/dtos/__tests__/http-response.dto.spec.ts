import { plainToInstance } from 'class-transformer'
import { HttpResponseDto } from '../http-response.dto'

// Concrete implementation for testing the abstract class
class TestHttpResponseDto extends HttpResponseDto<{
  id: string
  name: string
}> {
  data: { id: string; name: string } | null | undefined

  message: string
}

class StringResponseDto extends HttpResponseDto<string> {
  data: string | null | undefined

  message: string
}

class NumberResponseDto extends HttpResponseDto<number> {
  data: number | null | undefined

  message: string
}

describe('HttpResponseDto', () => {
  describe('Abstract Class Structure', () => {
    it('should be extended by concrete classes', () => {
      const dto = new TestHttpResponseDto()
      dto.data = { id: '123', name: 'Test' }
      dto.message = 'Success'

      expect(dto).toBeDefined()
      expect(dto).toHaveProperty('data')
      expect(dto).toHaveProperty('message')
    })

    it('should have abstract data property', () => {
      const dto = new TestHttpResponseDto()
      dto.data = { id: '1', name: 'Item' }
      dto.message = 'OK'

      expect(dto.data).toEqual({ id: '1', name: 'Item' })
    })

    it('should have abstract message property', () => {
      const dto = new TestHttpResponseDto()
      dto.data = null
      dto.message = 'Not found'

      expect(dto.message).toBe('Not found')
    })
  })

  describe('Generic Type Support', () => {
    it('should support object type data', () => {
      const dto = new TestHttpResponseDto()
      dto.data = { id: '456', name: 'Object Test' }
      dto.message = 'Object response'

      expect(dto.data).toHaveProperty('id')
      expect(dto.data).toHaveProperty('name')
      expect(dto.data?.id).toBe('456')
      expect(dto.data?.name).toBe('Object Test')
    })

    it('should support string type data', () => {
      const dto = new StringResponseDto()
      dto.data = 'Simple string response'
      dto.message = 'Success'

      expect(typeof dto.data).toBe('string')
      expect(dto.data).toBe('Simple string response')
    })

    it('should support number type data', () => {
      const dto = new NumberResponseDto()
      dto.data = 42
      dto.message = 'Numeric response'

      expect(typeof dto.data).toBe('number')
      expect(dto.data).toBe(42)
    })

    it('should support null data', () => {
      const dto = new TestHttpResponseDto()
      dto.data = null
      dto.message = 'No data available'

      expect(dto.data).toBeNull()
      expect(dto.message).toBe('No data available')
    })

    it('should support undefined data', () => {
      const dto = new TestHttpResponseDto()
      dto.data = undefined
      dto.message = 'No content'

      expect(dto.data).toBeUndefined()
      expect(dto.message).toBe('No content')
    })
  })

  describe('Transformation', () => {
    it('should transform plain object to DTO instance', () => {
      const plainObject = {
        data: { id: '789', name: 'Transformed' },
        message: 'Transformation successful',
      }

      const dtoInstance = plainToInstance(TestHttpResponseDto, plainObject)

      expect(dtoInstance).toBeInstanceOf(TestHttpResponseDto)
      expect(dtoInstance.data).toEqual({ id: '789', name: 'Transformed' })
      expect(dtoInstance.message).toBe('Transformation successful')
    })

    it('should transform null data correctly', () => {
      const plainObject = {
        data: null,
        message: 'Null data response',
      }

      const dtoInstance = plainToInstance(TestHttpResponseDto, plainObject)

      expect(dtoInstance.data).toBeNull()
      expect(dtoInstance.message).toBe('Null data response')
    })
  })

  describe('Data Property Flexibility', () => {
    it('should accept complex nested objects', () => {
      class ComplexResponseDto extends HttpResponseDto<{
        user: { id: string; profile: { name: string; age: number } }
      }> {
        data:
          | { user: { id: string; profile: { name: string; age: number } } }
          | null
          | undefined

        message: string
      }

      const dto = new ComplexResponseDto()
      dto.data = {
        user: {
          id: 'user-123',
          profile: { name: 'John Doe', age: 30 },
        },
      }
      dto.message = 'Complex data retrieved'

      expect(dto.data?.user.id).toBe('user-123')
      expect(dto.data?.user.profile.name).toBe('John Doe')
      expect(dto.data?.user.profile.age).toBe(30)
    })

    it('should accept array type data', () => {
      class ArrayResponseDto extends HttpResponseDto<string[]> {
        data: string[] | null | undefined

        message: string
      }

      const dto = new ArrayResponseDto()
      dto.data = ['item1', 'item2', 'item3']
      dto.message = 'Array response'

      expect(Array.isArray(dto.data)).toBe(true)
      expect(dto.data).toHaveLength(3)
      expect(dto.data).toContain('item1')
    })
  })

  describe('Message Property', () => {
    it('should accept success messages', () => {
      const dto = new TestHttpResponseDto()
      dto.data = { id: '1', name: 'Test' }
      dto.message = 'Operation completed successfully'

      expect(dto.message).toBe('Operation completed successfully')
    })

    it('should accept error messages', () => {
      const dto = new TestHttpResponseDto()
      dto.data = null
      dto.message = 'An error occurred'

      expect(dto.message).toBe('An error occurred')
    })

    it('should accept informational messages', () => {
      const dto = new TestHttpResponseDto()
      dto.data = { id: '2', name: 'Info' }
      dto.message = 'Data retrieved from cache'

      expect(dto.message).toBe('Data retrieved from cache')
    })
  })

  describe('Real-world Scenarios', () => {
    it('should represent successful API response', () => {
      const dto = new TestHttpResponseDto()
      dto.data = { id: 'usr-001', name: 'John Doe' }
      dto.message = 'User retrieved successfully'

      expect(dto.data).toBeDefined()
      expect(dto.data?.id).toBe('usr-001')
      expect(dto.message).toContain('success')
    })

    it('should represent not found response', () => {
      const dto = new TestHttpResponseDto()
      dto.data = null
      dto.message = 'User not found'

      expect(dto.data).toBeNull()
      expect(dto.message).toContain('not found')
    })

    it('should represent created response', () => {
      const dto = new TestHttpResponseDto()
      dto.data = { id: 'new-123', name: 'New Item' }
      dto.message = 'Resource created successfully'

      expect(dto.data?.id).toContain('new-')
      expect(dto.message).toContain('created')
    })
  })
})
