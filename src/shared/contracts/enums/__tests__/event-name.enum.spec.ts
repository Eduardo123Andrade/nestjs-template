import { EventName } from '../event-name.enum'

describe('EventName Enum', () => {
  describe('Enum Values', () => {
    it('should have USER_CREATED event', () => {
      expect(EventName.USER_CREATED).toBeDefined()
      expect(EventName.USER_CREATED).toBe('USER_CREATED')
    })

    it('should have RESEND_ACTIVATION_TOKEN event', () => {
      expect(EventName.RESEND_ACTIVATION_TOKEN).toBeDefined()
      expect(EventName.RESEND_ACTIVATION_TOKEN).toBe('RESEND_ACTIVATION_TOKEN')
    })

    it('should have RECOVER_PASSWORD_TOKEN event', () => {
      expect(EventName.RECOVER_PASSWORD_TOKEN).toBeDefined()
      expect(EventName.RECOVER_PASSWORD_TOKEN).toBe('RECOVER_PASSWORD_TOKEN')
    })
  })

  describe('Enum Structure', () => {
    it('should have exactly 3 event names', () => {
      const eventNames = Object.keys(EventName)
      expect(eventNames).toHaveLength(3)
    })

    it('should have all expected event names', () => {
      const eventNames = Object.keys(EventName)

      expect(eventNames).toContain('USER_CREATED')
      expect(eventNames).toContain('RESEND_ACTIVATION_TOKEN')
      expect(eventNames).toContain('RECOVER_PASSWORD_TOKEN')
    })

    it('should have string values for all events', () => {
      Object.values(EventName).forEach((value) => {
        expect(typeof value).toBe('string')
      })
    })
  })

  describe('Enum Usage', () => {
    it('should be usable in switch statements', () => {
      const getEventDescription = (event: EventName): string => {
        switch (event) {
          case EventName.USER_CREATED:
            return 'User has been created'
          case EventName.RESEND_ACTIVATION_TOKEN:
            return 'Resending activation token'
          case EventName.RECOVER_PASSWORD_TOKEN:
            return 'Updating password token'
          default:
            return 'Unknown event'
        }
      }

      expect(getEventDescription(EventName.USER_CREATED)).toBe(
        'User has been created'
      )
      expect(getEventDescription(EventName.RESEND_ACTIVATION_TOKEN)).toBe(
        'Resending activation token'
      )
      expect(getEventDescription(EventName.RECOVER_PASSWORD_TOKEN)).toBe(
        'Updating password token'
      )
    })

    it('should be usable in type annotations', () => {
      const handleEvent = (eventName: EventName): boolean => {
        return Object.values(EventName).includes(eventName)
      }

      expect(handleEvent(EventName.USER_CREATED)).toBe(true)
      expect(handleEvent(EventName.RESEND_ACTIVATION_TOKEN)).toBe(true)
      expect(handleEvent(EventName.RECOVER_PASSWORD_TOKEN)).toBe(true)
    })

    it('should be usable in object keys', () => {
      const eventHandlers = {
        [EventName.USER_CREATED]: () => 'Handle user created',
        [EventName.RESEND_ACTIVATION_TOKEN]: () => 'Handle resend token',
        [EventName.RECOVER_PASSWORD_TOKEN]: () => 'Handle update password',
      }

      expect(eventHandlers[EventName.USER_CREATED]()).toBe(
        'Handle user created'
      )
      expect(eventHandlers[EventName.RESEND_ACTIVATION_TOKEN]()).toBe(
        'Handle resend token'
      )
      expect(eventHandlers[EventName.RECOVER_PASSWORD_TOKEN]()).toBe(
        'Handle update password'
      )
    })

    it('should be comparable with strict equality', () => {
      const event1 = EventName.USER_CREATED
      const event2 = EventName.USER_CREATED
      const event3 = EventName.RESEND_ACTIVATION_TOKEN

      expect(event1 === event2).toBe(true)
      expect(event1 === event3).toBe(false)
    })
  })

  describe('Enum Iteration', () => {
    it('should be iterable over values', () => {
      const values = Object.values(EventName)

      expect(values).toContain('USER_CREATED')
      expect(values).toContain('RESEND_ACTIVATION_TOKEN')
      expect(values).toContain('RECOVER_PASSWORD_TOKEN')
    })

    it('should be iterable over keys', () => {
      const keys = Object.keys(EventName)

      expect(keys).toContain('USER_CREATED')
      expect(keys).toContain('RESEND_ACTIVATION_TOKEN')
      expect(keys).toContain('RECOVER_PASSWORD_TOKEN')
    })

    it('should allow filtering events', () => {
      const activationEvents = Object.values(EventName).filter((event) =>
        event.includes('ACTIVATION')
      )

      expect(activationEvents).toHaveLength(1)
      expect(activationEvents).toContain('RESEND_ACTIVATION_TOKEN')
    })

    it('should allow mapping events', () => {
      const eventDescriptions = Object.values(EventName).map((event) => ({
        name: event,
        type: 'system_event',
      }))

      expect(eventDescriptions).toHaveLength(3)
      expect(eventDescriptions[0]).toHaveProperty('name')
      expect(eventDescriptions[0]).toHaveProperty('type', 'system_event')
    })
  })

  describe('Real-world Scenarios', () => {
    it('should validate event names', () => {
      const isValidEventName = (value: string): value is EventName => {
        return Object.values(EventName).includes(value as EventName)
      }

      expect(isValidEventName('USER_CREATED')).toBe(true)
      expect(isValidEventName('RESEND_ACTIVATION_TOKEN')).toBe(true)
      expect(isValidEventName('RECOVER_PASSWORD_TOKEN')).toBe(true)
      expect(isValidEventName('INVALID_EVENT')).toBe(false)
    })

    it('should be used in event emitter patterns', () => {
      interface EventPayload {
        eventName: EventName
        data: unknown
      }

      const createEvent = (
        eventName: EventName,
        data: unknown
      ): EventPayload => {
        return { eventName, data }
      }

      const userCreatedEvent = createEvent(EventName.USER_CREATED, {
        userId: '123',
      })

      expect(userCreatedEvent.eventName).toBe(EventName.USER_CREATED)
      expect(userCreatedEvent.data).toEqual({ userId: '123' })
    })

    it('should support event categorization', () => {
      const getUserEvents = (): EventName[] => {
        return [EventName.USER_CREATED, EventName.RESEND_ACTIVATION_TOKEN]
      }

      const getPasswordEvents = (): EventName[] => {
        return [EventName.RECOVER_PASSWORD_TOKEN]
      }

      expect(getUserEvents()).toHaveLength(2)
      expect(getUserEvents()).toContain(EventName.USER_CREATED)
      expect(getPasswordEvents()).toHaveLength(1)
      expect(getPasswordEvents()).toContain(EventName.RECOVER_PASSWORD_TOKEN)
    })
  })

  describe('Type Safety', () => {
    it('should enforce type safety in function parameters', () => {
      const processEvent = (eventName: EventName): string => {
        return `Processing ${eventName}`
      }

      expect(processEvent(EventName.USER_CREATED)).toBe(
        'Processing USER_CREATED'
      )
      expect(processEvent(EventName.RESEND_ACTIVATION_TOKEN)).toBe(
        'Processing RESEND_ACTIVATION_TOKEN'
      )
      expect(processEvent(EventName.RECOVER_PASSWORD_TOKEN)).toBe(
        'Processing RECOVER_PASSWORD_TOKEN'
      )
    })

    it('should work with Record types', () => {
      type EventHandlers = Record<EventName, () => void>

      const handlers: EventHandlers = {
        [EventName.USER_CREATED]: () => {},
        [EventName.RESEND_ACTIVATION_TOKEN]: () => {},
        [EventName.RECOVER_PASSWORD_TOKEN]: () => {},
      }

      expect(Object.keys(handlers)).toHaveLength(3)
      expect(handlers[EventName.USER_CREATED]).toBeDefined()
    })
  })
})
