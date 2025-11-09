import { Test, TestingModule } from '@nestjs/testing'
import { RecoverPasswordToken } from 'src/auth/domain/entities'
import { RECOVER_PASSWORD_TOKEN_REPOSITORY_TOKEN } from 'src/auth/domain/interfaces'
import {
  ExpiredToken,
  InvalidCredential,
  RecoverPasswordTokenNotFound,
} from 'src/auth/errors'
import { RecoverPasswordTokenService } from 'src/auth/infrastructure/services/recover-password-token.service'

const MOCK_START_TIME = new Date('2025-10-24T10:00:00Z')

const recoverPasswordTokenRepositoryMock = {
  save: jest.fn(),
  findByToken: jest.fn(),
}

describe('RecoverPasswordTokenService', () => {
  let recoverPasswordTokenService: RecoverPasswordTokenService
  jest.useFakeTimers()

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        RecoverPasswordTokenService,
        {
          provide: RECOVER_PASSWORD_TOKEN_REPOSITORY_TOKEN,
          useValue: recoverPasswordTokenRepositoryMock,
        },
      ],
    }).compile()

    recoverPasswordTokenService = moduleRef.get<RecoverPasswordTokenService>(
      RecoverPasswordTokenService
    )
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('should be defined', () => {
    expect(recoverPasswordTokenService).toBeDefined()
  })

  describe('create', () => {
    it('should be defined', () => {
      expect(recoverPasswordTokenService.create).toBeDefined()
    })

    it('should create a recover password token', async () => {
      const userId = 'user-id-123'
      const activeUserToken = await recoverPasswordTokenService.create(userId)

      expect(activeUserToken).toBeDefined()
      expect(activeUserToken.userId).toBe(userId)
      expect(activeUserToken.token).toBeDefined()
      expect(activeUserToken.expiresAt).toBeInstanceOf(Date)

      expect(recoverPasswordTokenRepositoryMock.save).toHaveBeenCalledWith(
        activeUserToken
      )
      expect(recoverPasswordTokenRepositoryMock.save).toHaveBeenCalledTimes(1)
    })
  })

  describe('verify', () => {
    it('should verify and return a recover password token', async () => {
      const tokenString = 'valid-token-123'
      const mockToken = {
        id: 'token-id-123',
        userId: 'user-id-123',
        token: tokenString,
        expiresAt: new Date(Date.now() + 1000 * 60 * 60),
      }

      recoverPasswordTokenRepositoryMock.findByToken = jest
        .fn()
        .mockResolvedValue(mockToken)

      const verifiedToken = await recoverPasswordTokenService.find(tokenString)

      expect(verifiedToken).toBeDefined()
      expect(verifiedToken).toEqual(mockToken)
      expect(
        recoverPasswordTokenRepositoryMock.findByToken
      ).toHaveBeenCalledWith(tokenString)
      expect(
        recoverPasswordTokenRepositoryMock.findByToken
      ).toHaveBeenCalledTimes(1)
    })

    it('should throw an error if token is not found', async () => {
      const tokenString = 'invalid-token-123'

      recoverPasswordTokenRepositoryMock.findByToken = jest
        .fn()
        .mockResolvedValue(null)

      await expect(
        recoverPasswordTokenService.find(tokenString)
      ).rejects.toThrow(RecoverPasswordTokenNotFound)

      expect(
        recoverPasswordTokenRepositoryMock.findByToken
      ).toHaveBeenCalledWith(tokenString)
      expect(
        recoverPasswordTokenRepositoryMock.findByToken
      ).toHaveBeenCalledTimes(1)
    })
  })

  describe('validateToken', () => {
    it('should be defined', () => {
      expect(recoverPasswordTokenService).toBeDefined()
      expect(recoverPasswordTokenService.validateToken).toBeDefined()
    })

    it('should return RecoverPasswordToken', async () => {
      const userId = 'user-id-123'
      const activeUserToken = await recoverPasswordTokenService.create(userId)

      recoverPasswordTokenRepositoryMock.findByToken.mockResolvedValue(
        activeUserToken
      )

      const validToken = await recoverPasswordTokenService.validateToken(
        userId,
        `${activeUserToken.token}`
      )

      expect(validToken).toBeDefined()
      expect(validToken).toBeInstanceOf(RecoverPasswordToken)
      expect(recoverPasswordTokenRepositoryMock.findByToken).toHaveBeenCalled()
      expect(
        recoverPasswordTokenRepositoryMock.findByToken
      ).toHaveBeenCalledTimes(1)
    })

    it('should throw ExpiredTokenError if the date is after expired date', async () => {
      const userId = 'user-id-123'
      jest.setSystemTime(MOCK_START_TIME)

      const activeUserToken = await recoverPasswordTokenService.create(userId)

      const expirationTime = activeUserToken.expiresAt.getTime()
      const TIME_TO_ADVANCE = expirationTime - MOCK_START_TIME.getTime() + 1

      recoverPasswordTokenRepositoryMock.findByToken.mockResolvedValue(
        activeUserToken
      )

      jest.advanceTimersByTime(TIME_TO_ADVANCE)

      recoverPasswordTokenRepositoryMock.findByToken.mockResolvedValue(
        activeUserToken
      )

      await expect(
        recoverPasswordTokenService.validateToken(
          userId,
          `${activeUserToken.token}`
        )
      ).rejects.toThrow(ExpiredToken)
    })

    it('should throw ExpiredTokenError if the token dont belong to this user', async () => {
      const userId = 'user-id-123'
      const activeUserToken = await recoverPasswordTokenService.create(userId)

      recoverPasswordTokenRepositoryMock.findByToken.mockResolvedValue(
        activeUserToken
      )

      await expect(
        recoverPasswordTokenService.validateToken(
          'wrong-user-id',
          `${activeUserToken.token}`
        )
      ).rejects.toThrow(InvalidCredential)
    })
  })
})
