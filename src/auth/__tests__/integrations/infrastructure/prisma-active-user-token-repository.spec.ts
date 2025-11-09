import { Test, TestingModule } from '@nestjs/testing'
import { ActiveUserToken } from 'src/auth/domain/entities'
import { PrismaActiveUserTokenRepository } from 'src/auth/infrastructure'
import { PrismaService } from 'src/shared/prisma/prisma.service'
import { createMockUserOnDb } from '../../data'

describe('PrismaActiveUserTokenRepository', () => {
  let prismaActiveUserTokenRepository: PrismaActiveUserTokenRepository
  let prismaService: PrismaService

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [PrismaActiveUserTokenRepository, PrismaService],
    }).compile()

    prismaActiveUserTokenRepository =
      moduleRef.get<PrismaActiveUserTokenRepository>(
        PrismaActiveUserTokenRepository
      )
    prismaService = moduleRef.get<PrismaService>(PrismaService)

    await prismaService.activeUserToken.deleteMany()
    await prismaService.user.deleteMany()
  })

  it('should be defined', () => {
    expect(prismaActiveUserTokenRepository).toBeDefined()
  })

  describe('save', () => {
    it('should save an active user token', async () => {
      const user = await createMockUserOnDb(prismaService)

      const activeUserToken = ActiveUserToken.create(user.id)

      await expect(
        prismaActiveUserTokenRepository.save(activeUserToken)
      ).resolves.not.toThrow()

      const savedToken = await prismaService.activeUserToken.findUnique({
        where: { id: activeUserToken.id },
      })

      expect(savedToken).toBeDefined()
      expect(savedToken?.token).toBe(`${activeUserToken.token}`)
      expect(savedToken?.userId).toBe(activeUserToken.userId)
      expect(savedToken?.expiresAt).toEqual(activeUserToken.expiresAt)
    })
  })

  describe('findByToken', () => {
    it('should find a token by token string', async () => {
      const user = await createMockUserOnDb(prismaService)

      const activeUserToken = ActiveUserToken.create(user.id)

      await expect(
        prismaActiveUserTokenRepository.save(activeUserToken)
      ).resolves.not.toThrow()

      const foundToken = await prismaActiveUserTokenRepository.findByToken(
        `${activeUserToken.token}`
      )

      expect(foundToken).toBeDefined()
      expect(foundToken).not.toBeNull()
      expect(foundToken?.id).toBe(activeUserToken.id)
      expect(foundToken?.token).toBe(activeUserToken.token)
      expect(foundToken?.userId).toBe(activeUserToken.userId)
      expect(foundToken?.expiresAt).toEqual(activeUserToken.expiresAt)
    })

    it('should return null if token not found', async () => {
      const foundToken =
        await prismaActiveUserTokenRepository.findByToken('non-existing-token')
      expect(foundToken).toBeNull()
    })
  })
})
