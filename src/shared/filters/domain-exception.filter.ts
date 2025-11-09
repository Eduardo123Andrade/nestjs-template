import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common'
import { Response } from 'express'
import {
  ConflictEntity,
  DomainError,
  EntityNotFound,
  InvalidFormat,
} from '../errors'
import {
  ExpiredToken,
  InvalidCredential,
  NoMatchPasswordError,
  UserIsNotActive,
} from 'src/auth/errors'

@Catch(DomainError)
export class DomainExceptionFilter implements ExceptionFilter {
  catch(exception: DomainError, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<Response>()

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR
    const message = exception.message

    if (exception instanceof ConflictEntity) {
      statusCode = HttpStatus.CONFLICT
    } else if (
      exception instanceof InvalidFormat ||
      exception instanceof NoMatchPasswordError
    ) {
      statusCode = HttpStatus.BAD_REQUEST
    } else if (exception instanceof EntityNotFound) {
      statusCode = HttpStatus.NOT_FOUND
    } else if (
      exception instanceof InvalidCredential ||
      exception instanceof UserIsNotActive ||
      exception instanceof ExpiredToken
    ) {
      statusCode = HttpStatus.UNAUTHORIZED
    }

    response.status(statusCode).json({
      statusCode: statusCode,
      message: message,
      error: exception.name,
      timestamp: new Date().toISOString(),
    })
  }
}
