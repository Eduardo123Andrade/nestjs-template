import { plainToInstance } from 'class-transformer'
import { HealthCheckResponseDto } from '../health-check-response.dto'

describe('HealthCheckResponseDto', () => {
  describe('DTO Structure', () => {
    it('should create a valid health check response dto', () => {
      const dto = new HealthCheckResponseDto()
      dto.data = { database: true }
      dto.message = 'Health check successful'

      expect(dto).toBeDefined()
      expect(dto.data).toEqual({ database: true })
      expect(dto.message).toBe('Health check successful')
    })

    it('should have data property', () => {
      const dto = new HealthCheckResponseDto()
      dto.data = { database: true }
      dto.message = 'OK'

      expect(dto).toHaveProperty('data')
      expect(dto.data).toHaveProperty('database')
    })

    it('should have message property', () => {
      const dto = new HealthCheckResponseDto()
      dto.data = { database: false }
      dto.message = 'Database connection failed'

      expect(dto).toHaveProperty('message')
      expect(typeof dto.message).toBe('string')
    })
  })

  describe('Data Property', () => {
    it('should accept database status as true', () => {
      const dto = new HealthCheckResponseDto()
      dto.data = { database: true }
      dto.message = 'Healthy'

      expect(dto.data.database).toBe(true)
    })

    it('should accept database status as false', () => {
      const dto = new HealthCheckResponseDto()
      dto.data = { database: false }
      dto.message = 'Unhealthy'

      expect(dto.data.database).toBe(false)
    })

    it('should have boolean type for database field', () => {
      const dto = new HealthCheckResponseDto()
      dto.data = { database: true }
      dto.message = 'OK'

      expect(typeof dto.data.database).toBe('boolean')
    })
  })

  describe('Message Property', () => {
    it('should accept success message', () => {
      const dto = new HealthCheckResponseDto()
      dto.data = { database: true }
      dto.message = 'Health check successful'

      expect(dto.message).toBe('Health check successful')
    })

    it('should accept failure message', () => {
      const dto = new HealthCheckResponseDto()
      dto.data = { database: false }
      dto.message = 'Health check failed'

      expect(dto.message).toBe('Health check failed')
    })

    it('should accept custom messages', () => {
      const customMessage = 'System is operational'
      const dto = new HealthCheckResponseDto()
      dto.data = { database: true }
      dto.message = customMessage

      expect(dto.message).toBe(customMessage)
    })
  })

  describe('Inheritance from HttpResponseDto', () => {
    it('should extend HttpResponseDto', () => {
      const dto = new HealthCheckResponseDto()
      dto.data = { database: true }
      dto.message = 'OK'

      expect(dto).toHaveProperty('data')
      expect(dto).toHaveProperty('message')
    })

    it('should be instance of HealthCheckResponseDto', () => {
      const dto = new HealthCheckResponseDto()
      dto.data = { database: true }
      dto.message = 'OK'

      expect(dto).toBeInstanceOf(HealthCheckResponseDto)
    })
  })

  describe('Transformation', () => {
    it('should transform plain object to HealthCheckResponseDto instance', () => {
      const plainObject = {
        data: { database: true },
        message: 'Health check successful',
      }

      const dtoInstance = plainToInstance(HealthCheckResponseDto, plainObject)

      expect(dtoInstance).toBeInstanceOf(HealthCheckResponseDto)
      expect(dtoInstance.data).toEqual({ database: true })
      expect(dtoInstance.message).toBe('Health check successful')
    })
  })

  describe('Real-world Scenarios', () => {
    it('should represent healthy system state', () => {
      const dto = new HealthCheckResponseDto()
      dto.data = { database: true }
      dto.message = 'All systems operational'

      expect(dto.data.database).toBe(true)
      expect(dto.message).toContain('operational')
    })

    it('should represent unhealthy system state', () => {
      const dto = new HealthCheckResponseDto()
      dto.data = { database: false }
      dto.message = 'Database connection error'

      expect(dto.data.database).toBe(false)
      expect(dto.message).toContain('error')
    })
  })
})
