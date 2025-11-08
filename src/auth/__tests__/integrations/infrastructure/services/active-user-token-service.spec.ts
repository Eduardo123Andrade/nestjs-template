import { Test, TestingModule } from '@nestjs/testing'
import { ACTIVATION_TOKEN_REPOSITORY_TOKEN } from 'src/auth/domain/interfaces'
import { ActiveUserTokenNotFound } from 'src/auth/errors'
import { ActiveUserTokenService } from 'src/auth/infrastructure'

const activeUserTokenRepositoryMock = {
  save: jest.fn(),
  findByToken: jest.fn(),
}

describe('ActaiveUserTokenService', () => {
  let activeUserTokenService: ActiveUserTokenService

  beforeAll(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        ActiveUserTokenService,
        {
          provide: ACTIVATION_TOKEN_REPOSITORY_TOKEN,
          useValue: activeUserTokenRepositoryMock,
        },
      ],
    }).compile()

    activeUserTokenService = moduleRef.get<ActiveUserTokenService>(
      ActiveUserTokenService
    )
  })

  it('should be defined', () => {
    expect(activeUserTokenService).toBeDefined()
  })

  describe('create', () => {
    it('should create an active user token', async () => {
      const userId = 'user-id-123'
      const activeUserToken = await activeUserTokenService.create(userId)

      expect(activeUserToken).toBeDefined()
      expect(activeUserToken.userId).toBe(userId)
      expect(activeUserToken.token).toBeDefined()
      expect(activeUserToken.expiresAt).toBeInstanceOf(Date)

      expect(activeUserTokenRepositoryMock.save).toHaveBeenCalledWith(
        activeUserToken
      )
      expect(activeUserTokenRepositoryMock.save).toHaveBeenCalledTimes(1)
    })
  })

  describe('verify', () => {
    it('should verify and return an active user token', async () => {
      const tokenString = 'valid-token-123'
      const mockToken = {
        id: 'token-id-123',
        userId: 'user-id-123',
        token: tokenString,
        expiresAt: new Date(Date.now() + 1000 * 60 * 60),
      }

      activeUserTokenRepositoryMock.findByToken = jest
        .fn()
        .mockResolvedValue(mockToken)

      const verifiedToken = await activeUserTokenService.find(tokenString)

      expect(verifiedToken).toBeDefined()
      expect(verifiedToken).toEqual(mockToken)
      expect(activeUserTokenRepositoryMock.findByToken).toHaveBeenCalledWith(
        tokenString
      )
      expect(activeUserTokenRepositoryMock.findByToken).toHaveBeenCalledTimes(1)
    })

    it('should throw an error if token is not found', async () => {
      const tokenString = 'invalid-token-123'

      activeUserTokenRepositoryMock.findByToken = jest
        .fn()
        .mockResolvedValue(null)

      await expect(activeUserTokenService.find(tokenString)).rejects.toThrow(
        ActiveUserTokenNotFound
      )

      expect(activeUserTokenRepositoryMock.findByToken).toHaveBeenCalledWith(
        tokenString
      )
      expect(activeUserTokenRepositoryMock.findByToken).toHaveBeenCalledTimes(1)
    })
  })
})
