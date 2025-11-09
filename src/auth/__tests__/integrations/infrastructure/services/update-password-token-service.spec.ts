import { Test, TestingModule } from '@nestjs/testing'
import { UpdatePasswordToken } from 'src/auth/domain/entities'
import { UPDATE_PASSWORD_TOKEN_REPOSITORY_TOKEN } from 'src/auth/domain/interfaces'
import {
  ExpiredToken,
  InvalidCredential,
  UpdatePasswordTokenNotFound,
} from 'src/auth/errors'
import { UpdatePasswordTokenService } from 'src/auth/infrastructure/services/update-password-token.service'

const MOCK_START_TIME = new Date('2025-10-24T10:00:00Z')

const updatePasswordTokenRepositoryMock = {
  save: jest.fn(),
  findByToken: jest.fn(),
}

describe('UpdatePasswordTokenService', () => {
  let updatePasswordTokenService: UpdatePasswordTokenService
  jest.useFakeTimers()

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        UpdatePasswordTokenService,
        {
          provide: UPDATE_PASSWORD_TOKEN_REPOSITORY_TOKEN,
          useValue: updatePasswordTokenRepositoryMock,
        },
      ],
    }).compile()

    updatePasswordTokenService = moduleRef.get<UpdatePasswordTokenService>(
      UpdatePasswordTokenService
    )
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('should be defined', () => {
    expect(updatePasswordTokenService).toBeDefined()
  })

  describe('create', () => {
    it('should be defined', () => {
      expect(updatePasswordTokenService.create).toBeDefined()
    })

    it('should create a update password token', async () => {
      const userId = 'user-id-123'
      const activeUserToken = await updatePasswordTokenService.create(userId)

      expect(activeUserToken).toBeDefined()
      expect(activeUserToken.userId).toBe(userId)
      expect(activeUserToken.token).toBeDefined()
      expect(activeUserToken.expiresAt).toBeInstanceOf(Date)

      expect(updatePasswordTokenRepositoryMock.save).toHaveBeenCalledWith(
        activeUserToken
      )
      expect(updatePasswordTokenRepositoryMock.save).toHaveBeenCalledTimes(1)
    })
  })

  describe('verify', () => {
    it('should verify and return an update password token', async () => {
      const tokenString = 'valid-token-123'
      const mockToken = {
        id: 'token-id-123',
        userId: 'user-id-123',
        token: tokenString,
        expiresAt: new Date(Date.now() + 1000 * 60 * 60),
      }

      updatePasswordTokenRepositoryMock.findByToken = jest
        .fn()
        .mockResolvedValue(mockToken)

      const verifiedToken = await updatePasswordTokenService.find(tokenString)

      expect(verifiedToken).toBeDefined()
      expect(verifiedToken).toEqual(mockToken)
      expect(
        updatePasswordTokenRepositoryMock.findByToken
      ).toHaveBeenCalledWith(tokenString)
      expect(
        updatePasswordTokenRepositoryMock.findByToken
      ).toHaveBeenCalledTimes(1)
    })

    it('should throw an error if token is not found', async () => {
      const tokenString = 'invalid-token-123'

      updatePasswordTokenRepositoryMock.findByToken = jest
        .fn()
        .mockResolvedValue(null)

      await expect(
        updatePasswordTokenService.find(tokenString)
      ).rejects.toThrow(UpdatePasswordTokenNotFound)

      expect(
        updatePasswordTokenRepositoryMock.findByToken
      ).toHaveBeenCalledWith(tokenString)
      expect(
        updatePasswordTokenRepositoryMock.findByToken
      ).toHaveBeenCalledTimes(1)
    })
  })

  describe('validateToken', () => {
    it('should be defined', () => {
      expect(updatePasswordTokenService).toBeDefined()
      expect(updatePasswordTokenService.validateToken).toBeDefined()
    })

    it('should return UpdatePasswordToken', async () => {
      const userId = 'user-id-123'
      const activeUserToken = await updatePasswordTokenService.create(userId)

      updatePasswordTokenRepositoryMock.findByToken.mockResolvedValue(
        activeUserToken
      )

      const validToken = await updatePasswordTokenService.validateToken(
        userId,
        `${activeUserToken.token}`
      )

      expect(validToken).toBeDefined()
      expect(validToken).toBeInstanceOf(UpdatePasswordToken)
      expect(updatePasswordTokenRepositoryMock.findByToken).toHaveBeenCalled()
      expect(
        updatePasswordTokenRepositoryMock.findByToken
      ).toHaveBeenCalledTimes(1)
    })

    it('should throw ExpiredTokenError if the date is after expired date', async () => {
      const userId = 'user-id-123'
      jest.setSystemTime(MOCK_START_TIME)

      const activeUserToken = await updatePasswordTokenService.create(userId)

      const expirationTime = activeUserToken.expiresAt.getTime()
      const TIME_TO_ADVANCE = expirationTime - MOCK_START_TIME.getTime() + 1

      updatePasswordTokenRepositoryMock.findByToken.mockResolvedValue(
        activeUserToken
      )

      jest.advanceTimersByTime(TIME_TO_ADVANCE)

      updatePasswordTokenRepositoryMock.findByToken.mockResolvedValue(
        activeUserToken
      )

      await expect(
        updatePasswordTokenService.validateToken(
          userId,
          `${activeUserToken.token}`
        )
      ).rejects.toThrow(ExpiredToken)
    })

    it('should throw ExpiredTokenError if the token dont belong to this user', async () => {
      const userId = 'user-id-123'
      const activeUserToken = await updatePasswordTokenService.create(userId)

      updatePasswordTokenRepositoryMock.findByToken.mockResolvedValue(
        activeUserToken
      )

      await expect(
        updatePasswordTokenService.validateToken(
          'wrong-user-id',
          `${activeUserToken.token}`
        )
      ).rejects.toThrow(InvalidCredential)
    })
  })
})
