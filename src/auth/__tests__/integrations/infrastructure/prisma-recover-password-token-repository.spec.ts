import { Test, TestingModule } from '@nestjs/testing'
import { PrismaRecoverPasswordTokenRepository } from 'src/auth/infrastructure'
import { createMockUserOnDb } from '../../data'
import { PrismaService } from 'src/shared/prisma/prisma.service'
import { RecoverPasswordToken } from 'src/auth/domain/entities'

describe('PrismaRecoverPasswordTokenRepository', () => {
  let prismaRecoverPasswordTokenRepository: PrismaRecoverPasswordTokenRepository
  let prismaService: PrismaService

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [PrismaRecoverPasswordTokenRepository, PrismaService],
    }).compile()

    prismaRecoverPasswordTokenRepository =
      moduleRef.get<PrismaRecoverPasswordTokenRepository>(
        PrismaRecoverPasswordTokenRepository
      )

    prismaService = moduleRef.get<PrismaService>(PrismaService)

    await prismaService.recoverPasswordToken.deleteMany()
    await prismaService.user.deleteMany()
  })

  it('should be defined', () => {
    expect(prismaRecoverPasswordTokenRepository).toBeDefined()
  })

  describe('save', () => {
    it('should be defined', () => {
      expect(prismaRecoverPasswordTokenRepository.save).toBeDefined()
    })

    it('should save an active user token', async () => {
      const user = await createMockUserOnDb(prismaService)

      const updatePasswordToken = RecoverPasswordToken.create(user.id)

      await expect(
        prismaRecoverPasswordTokenRepository.save(updatePasswordToken)
      ).resolves.not.toThrow()

      const savedToken = await prismaService.recoverPasswordToken.findUnique({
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

      const updatePasswordToken = RecoverPasswordToken.create(user.id)

      await expect(
        prismaRecoverPasswordTokenRepository.save(updatePasswordToken)
      ).resolves.not.toThrow()

      const foundToken = await prismaRecoverPasswordTokenRepository.findByToken(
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
        await prismaRecoverPasswordTokenRepository.findByToken(
          'non-existing-token'
        )
      expect(foundToken).toBeNull()
    })
  })
})
