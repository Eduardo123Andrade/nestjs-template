import { Injectable } from '@nestjs/common'
import { IStatusLookupRepository } from '../domain/interfaces/status-lookup.interface'
import { PrismaService } from 'src/shared/prisma/prisma.service'
import { UserStatus } from '../types/user-status.type'
import { UserStatusNotFound } from 'src/shared/errors'

@Injectable()
export class PrismaLookupUserStatusRepository
  implements IStatusLookupRepository
{
  constructor(private readonly prismaService: PrismaService) {}

  async getIdByStatus(status: UserStatus): Promise<string> {
    const description = status as unknown as string
    const userStatus = await this.prismaService.userStatus.findFirst({
      where: { description },
      select: { id: true },
    })

    if (!userStatus) {
      throw new UserStatusNotFound(
        `CRITICAL: Status '${status}' not found in DB lookup table.`
      )
    }

    return userStatus.id
  }
}
