export class DomainError extends Error {
  private readonly _isOperational: boolean
  private readonly _loggable: boolean

  constructor(message: string, isOperational = true, loggable = true) {
    super(message)
    this.name = 'DomainError'
    this._isOperational = isOperational
    this._loggable = loggable
  }

  get isOperational(): boolean {
    return this._isOperational
  }

  get loggable(): boolean {
    return this._loggable
  }
}
