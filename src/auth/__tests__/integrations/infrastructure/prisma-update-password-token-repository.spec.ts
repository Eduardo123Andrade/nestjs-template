import { Test, TestingModule } from '@nestjs/testing'
import { PrismaUpdatePasswordTokenRepository } from 'src/auth/infrastructure'
import { createMockUserOnDb } from '../../data'
import { PrismaService } from 'src/shared/prisma/prisma.service'
import { UpdatePasswordToken } from 'src/auth/domain/entities'

describe('PrismaUpdatePasswordTokenRepository', () => {
  let prismaUpdatePasswordTokenRepository: PrismaUpdatePasswordTokenRepository
  let prismaService: PrismaService

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [PrismaUpdatePasswordTokenRepository, PrismaService],
    }).compile()

    prismaUpdatePasswordTokenRepository =
      moduleRef.get<PrismaUpdatePasswordTokenRepository>(
        PrismaUpdatePasswordTokenRepository
      )

    prismaService = moduleRef.get<PrismaService>(PrismaService)

    await prismaService.updatePasswordToken.deleteMany()
    await prismaService.user.deleteMany()
  })

  it('should be defined', () => {
    expect(prismaUpdatePasswordTokenRepository).toBeDefined()
  })

  describe('save', () => {
    it('should be defined', () => {
      expect(prismaUpdatePasswordTokenRepository.save).toBeDefined()
    })

    it('should save an active user token', async () => {
      const user = await createMockUserOnDb(prismaService)

      const updatePasswordToken = UpdatePasswordToken.create(user.id)

      await expect(
        prismaUpdatePasswordTokenRepository.save(updatePasswordToken)
      ).resolves.not.toThrow()

      const savedToken = await prismaService.updatePasswordToken.findUnique({
        where: { id: updatePasswordToken.id },
      })

      expect(savedToken).toBeDefined()
      expect(savedToken?.token).toBe(`${updatePasswordToken.token}`)
      expect(savedToken?.userId).toBe(updatePasswordToken.userId)
      expect(savedToken?.expiresAt).toEqual(updatePasswordToken.expiresAt)
    })
  })

  describe('findByToken', () => {
    it('should find a token by token string', async () => {
      const user = await createMockUserOnDb(prismaService)

      const updatePasswordToken = UpdatePasswordToken.create(user.id)

      await expect(
        prismaUpdatePasswordTokenRepository.save(updatePasswordToken)
      ).resolves.not.toThrow()

      const foundToken = await prismaUpdatePasswordTokenRepository.findByToken(
        `${updatePasswordToken.token}`
      )

      expect(foundToken).toBeDefined()
      expect(foundToken).not.toBeNull()
      expect(foundToken?.id).toBe(updatePasswordToken.id)
      expect(foundToken?.token).toBe(updatePasswordToken.token)
      expect(foundToken?.userId).toBe(updatePasswordToken.userId)
      expect(foundToken?.expiresAt).toEqual(updatePasswordToken.expiresAt)
    })

    it('should return null if token not found', async () => {
      const foundToken =
        await prismaUpdatePasswordTokenRepository.findByToken(
          'non-existing-token'
        )
      expect(foundToken).toBeNull()
    })
  })
})
