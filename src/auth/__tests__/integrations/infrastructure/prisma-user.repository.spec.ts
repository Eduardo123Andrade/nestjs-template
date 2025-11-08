import { Test } from '@nestjs/testing'
import { ActiveUserToken, User } from 'src/auth/domain/entities'
import { STATUS_LOOKUP_TOKEN } from 'src/auth/domain/interfaces'
import { PasswordVo } from 'src/auth/domain/value-objects'
import { PrismaUserRepository } from 'src/auth/infrastructure'
import { PrismaLookupUserStatusRepository } from 'src/auth/infrastructure/prisma-lookup-user-status.repository'
import { UserNotFound } from 'src/shared/errors'
import { PrismaService } from 'src/shared/prisma/prisma.service'
import { createMockUserEntity, createMockUserOnDb } from '../../data'

describe('PrismaUserRepository Integration Tests', () => {
  let prismaUserRepository: PrismaUserRepository
  let prismaService: PrismaService

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        PrismaUserRepository,
        PrismaService,
        {
          provide: STATUS_LOOKUP_TOKEN,
          useClass: PrismaLookupUserStatusRepository,
        },
      ],
    }).compile()

    prismaUserRepository =
      moduleRef.get<PrismaUserRepository>(PrismaUserRepository)
    prismaService = moduleRef.get<PrismaService>(PrismaService)
  })

  afterAll(async () => {
    await prismaService.$disconnect()
  })

  beforeEach(async () => {
    await prismaService.user.deleteMany()
  })

  describe('save', () => {
    it('should save a user and return the saved user', async () => {
      const user = createMockUserEntity()
      const activeToken = ActiveUserToken.create(user.id)

      await prismaUserRepository.save(user, activeToken)

      const retrievedUser = await prismaUserRepository.findUserByEmail(
        user.email.value
      )

      expect(retrievedUser).toBeDefined()
      expect(retrievedUser instanceof User).toBeTruthy()

      expect(retrievedUser.id).toBe(user.id)
      expect(retrievedUser.email.value).toBe(user.email.value)
      expect(retrievedUser.name).toBe(user.name)
      expect(retrievedUser.status).toBe('INACTIVE')

      expect(retrievedUser.password).toBeInstanceOf(PasswordVo)
    })
  })

  describe('findUserByEmail', () => {
    it('should return a user if exits', async () => {
      const user = createMockUserEntity()

      const activeUserToken = ActiveUserToken.create(user.id)

      await prismaUserRepository.save(user, activeUserToken)

      const retrievedUser = await prismaUserRepository.findUserByEmail(
        user.email.value
      )

      expect(retrievedUser).toBeDefined()
      expect(retrievedUser instanceof User).toBeTruthy()

      expect(retrievedUser.id).toBe(user.id)
      expect(retrievedUser.email.value).toBe(user.email.value)
      expect(retrievedUser.name).toBe(user.name)
      expect(retrievedUser.status).toBe('INACTIVE')

      expect(retrievedUser.password).toBeInstanceOf(PasswordVo)
    })

    it("should throw a 'UserNotFoundError' is the user doesn't exits", async () => {
      const wrongEmail = 'wrongEmail@email.com'

      await expect(
        prismaUserRepository.findUserByEmail(wrongEmail)
      ).rejects.toThrow(UserNotFound)

      await expect(
        prismaUserRepository.findUserByEmail(wrongEmail)
      ).rejects.toThrow('User not found')
    })
  })

  describe('activeUser', () => {
    it('should change user status to ACTIVE', async () => {
      const user = createMockUserEntity()

      const activeUserToken = ActiveUserToken.create(user.id)

      await prismaUserRepository.save(user, activeUserToken)

      let retrievedUser = await prismaUserRepository.findUserByEmail(
        user.email.value
      )

      expect(retrievedUser.status).toBe('INACTIVE')

      expect(prismaUserRepository.activateUser).toBeDefined()

      await prismaUserRepository.activateUser(user.id)

      retrievedUser = await prismaUserRepository.findUserByEmail(
        user.email.value
      )

      expect(retrievedUser.status).toBe('ACTIVE')
    })
  })

  describe('findUserById', () => {
    it('should be defined', () => {
      expect(prismaUserRepository.findUserById).toBeDefined()
    })

    it('should return a user if exits', async () => {
      const user = createMockUserEntity()
      const activeToken = ActiveUserToken.create(user.id)

      await prismaUserRepository.save(user, activeToken)

      const retrievedUser = await prismaUserRepository.findUserById(user.id)
      const retrievedToken = await prismaService.activeUserToken.findFirst({
        where: {
          userId: user.id,
        },
      })

      expect(retrievedToken).toBeDefined()
      expect(retrievedToken?.token).toBe(`${activeToken.token}`)
      expect(retrievedToken?.id).toBeDefined()
      expect(retrievedToken?.userId).toBe(user.id)

      expect(retrievedUser).toBeDefined()
      expect(retrievedUser instanceof User).toBeTruthy()

      expect(retrievedUser.id).toBe(user.id)
      expect(retrievedUser.email.value).toBe(user.email.value)
      expect(retrievedUser.name).toBe(user.name)
      expect(retrievedUser.status).toBe('INACTIVE')

      expect(retrievedUser.password).toBeInstanceOf(PasswordVo)
    })

    it("should throw a 'UserNotFoundError' is the user doesn't exits", async () => {
      const wrongId = 'wrong-id-123'

      await expect(prismaUserRepository.findUserById(wrongId)).rejects.toThrow(
        UserNotFound
      )

      await expect(prismaUserRepository.findUserById(wrongId)).rejects.toThrow(
        'User not found'
      )
    })
  })

  describe('updatePassword', () => {
    it('should be defined', () => {
      expect(prismaUserRepository.updatePassword).toBeDefined()
    })

    it('should return true, if the password was updated', async () => {
      const user = await createMockUserOnDb(prismaService)
      const newPassword = 'NEW_PASSWORD_123@'

      const result = await prismaUserRepository.updatePassword(
        user.id,
        newPassword
      )

      expect(result).toBe(true)

      const retrievedUser = await prismaService.user.findFirst({
        where: { id: user.id },
      })

      expect(retrievedUser).toBeDefined()
      expect(retrievedUser?.password).toBe(newPassword)
    })

    it('should return false, if the prisma return error P2025(no records to update)', async () => {
      const newPassword = 'NEW_PASSWORD_123@'
      const result = await prismaUserRepository.updatePassword(
        'nonexistent-id',
        newPassword
      )

      expect(result).toBeFalsy()
    })
  })
})
