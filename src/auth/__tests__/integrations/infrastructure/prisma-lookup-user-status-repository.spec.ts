import { PrismaService } from 'src/shared/prisma/prisma.service'
import { PrismaLookupUserStatusRepository } from 'src/auth/infrastructure/prisma-lookup-user-status.repository'
import { Test } from '@nestjs/testing'
import { isValidUuidV7 } from 'src/shared/utilities'
import { UserStatusNotFound } from 'src/shared/errors'
import { UserStatus } from 'src/auth/types/user-status.type'

describe('PrismaLookupUserStatusRepository', () => {
  let prismaLookupUserStatusRepository: PrismaLookupUserStatusRepository

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [PrismaLookupUserStatusRepository, PrismaService],
    }).compile()

    prismaLookupUserStatusRepository =
      moduleRef.get<PrismaLookupUserStatusRepository>(
        PrismaLookupUserStatusRepository
      )
  })

  describe('getIdByStatus', () => {
    it('should return a id if pass "INACTIVE" status', async () => {
      const id =
        await prismaLookupUserStatusRepository.getIdByStatus('INACTIVE')

      expect(id).toBeDefined()
      expect(isValidUuidV7(id)).toBeTruthy()
    })

    it('should return a id if pass "ACTIVE" status', async () => {
      const id = await prismaLookupUserStatusRepository.getIdByStatus('ACTIVE')

      expect(id).toBeDefined()
      expect(isValidUuidV7(id)).toBeTruthy()
    })

    it('should throw a "UserStatusNotFound" if pass an unexists status', () => {
      const invalidStatus = 'INVALID_STATUS' as unknown as UserStatus
      expect(
        prismaLookupUserStatusRepository.getIdByStatus(invalidStatus)
      ).rejects.toThrow(UserStatusNotFound)

      expect(
        prismaLookupUserStatusRepository.getIdByStatus(invalidStatus)
      ).rejects.toThrow(
        "CRITICAL: Status 'INVALID_STATUS' not found in DB lookup table."
      )
    })
  })
})
