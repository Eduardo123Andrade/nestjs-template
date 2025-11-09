import { ArgumentsHost, HttpStatus } from '@nestjs/common'
import {
  UserAlreadyExists,
  InvalidPasswordError,
  DomainError,
  UserNotFound,
} from '../../errors'
import { DomainExceptionFilter } from 'src/shared/filters'
import {
  ExpiredToken,
  InvalidCredential,
  NoMatchPasswordError,
  UserIsNotActive,
} from 'src/auth/errors'

describe('DomainExceptionFilter Unit Tests', () => {
  let filter: DomainExceptionFilter
  let mockJson: jest.Mock
  let mockStatus: jest.Mock
  let mockHost: ArgumentsHost

  beforeEach(() => {
    filter = new DomainExceptionFilter()

    mockJson = jest.fn()
    mockStatus = jest.fn().mockReturnValue({ json: mockJson }) // response.status(409).json({...})

    mockHost = {
      switchToHttp: jest.fn().mockReturnValue({
        getResponse: jest.fn().mockReturnValue({ status: mockStatus }),
        getRequest: jest.fn(),
      }),
      getType: jest.fn().mockReturnValue('http'),
    } as unknown as ArgumentsHost
  })

  it('should translate UserAlreadyExists (Domain Error) to HTTP 409 Conflict', () => {
    const exception = new UserAlreadyExists('Email already taken.')

    filter.catch(exception, mockHost)

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.CONFLICT)

    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.CONFLICT,
        message: 'Email already taken.',
        error: 'UserAlreadyExists',
      })
    )
  })

  it('should translate InvalidPasswordError to HTTP 400 Bad Request', () => {
    const exception = new InvalidPasswordError('Password too short.')

    filter.catch(exception, mockHost)

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST)
    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.BAD_REQUEST,
        message: 'Password too short.',
      })
    )
  })

  it('should translate NoMatchPasswordError to HTTP 400 Bad Request', () => {
    const exception = new NoMatchPasswordError()

    filter.catch(exception, mockHost)

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST)
    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.BAD_REQUEST,
        message: 'Password dont match with Confirm Password',
      })
    )
  })

  it('should translate InvalidCredential to HTTP 400 Bad Request', () => {
    const exception = new InvalidCredential()

    filter.catch(exception, mockHost)

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.UNAUTHORIZED)
    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.UNAUTHORIZED,
        message: 'Invalid credentials',
      })
    )
  })

  it('should translate UserIsNotActive to HTTP 400 Bad Request', () => {
    const exception = new UserIsNotActive()

    filter.catch(exception, mockHost)

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.UNAUTHORIZED)
    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.UNAUTHORIZED,
        message: 'User is not active',
      })
    )
  })

  it('should translate ExpiredToken to HTTP 400 Bad Request', () => {
    const exception = new ExpiredToken()

    filter.catch(exception, mockHost)

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.UNAUTHORIZED)
    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.UNAUTHORIZED,
        message: 'Expired token',
      })
    )
  })

  it('should translate UserNotFound to HTTP 404 Bad Request', () => {
    const exception = new UserNotFound('User not found')
    filter.catch(exception, mockHost)

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.NOT_FOUND)

    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.NOT_FOUND,
        message: 'User not found',
      })
    )
  })

  it('should default to HTTP 500 for unmapped DomainError', () => {
    const exception = new DomainError('Internal server error')

    filter.catch(exception, mockHost)

    expect(mockStatus).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR)

    expect(mockJson).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Internal server error',
      })
    )
  })
})
