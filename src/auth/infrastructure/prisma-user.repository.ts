import { Inject, Injectable } from '@nestjs/common'
import { UserNotFound } from 'src/shared/errors'
import { PrismaService } from 'src/shared/prisma/prisma.service'
import { ActiveUserToken, User } from '../domain/entities'
import {
  type IStatusLookupRepository,
  STATUS_LOOKUP_TOKEN,
} from '../domain/interfaces'
import { IAuthRepository } from '../domain/interfaces/auth-repository.interface'
import { CpfVo, EmailVo, PasswordVo } from '../domain/value-objects'
import { UserStatusEnum } from '../utilities'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library'

@Injectable()
export class PrismaUserRepository implements IAuthRepository {
  constructor(
    private readonly prismaService: PrismaService,
    @Inject(STATUS_LOOKUP_TOKEN)
    private readonly prismaLookupUserStatusRepository: IStatusLookupRepository
  ) {}

  async findUserByEmail(email: string): Promise<User> {
    const user = await this.prismaService.user.findFirst({
      where: {
        email,
      },
      include: {
        status: true,
      },
    })

    if (!user) {
      throw new UserNotFound('User not found')
    }

    const foundedUser = User.fromPersisted({
      birthday: user.birthdate,
      email: EmailVo.create(user.email),
      id: user.id,
      name: user.name,
      phone: user.phone,
      password: PasswordVo.fromHash(user.password),
      status: user.status.description as UserStatusEnum,
      cpf: CpfVo.fromPersistence(user.cpf),
    })

    return foundedUser
  }

  async save(user: User, activeToken: ActiveUserToken): Promise<void> {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { status, birthday, ...data } = user.toPersistence()

    const statusId = await this.prismaLookupUserStatusRepository.getIdByStatus(
      user.status
    )

    await this.prismaService.user.create({
      data: {
        ...data,
        birthdate: birthday,
        statusId,
        activeUserToken: {
          create: {
            id: activeToken.id,
            token: `${activeToken.token}`,
            expiresAt: activeToken.expiresAt,
          },
        },
      },
      include: {
        activeUserToken: true,
      },
    })
  }

  async activateUser(id: string): Promise<void> {
    const statusId = await this.prismaLookupUserStatusRepository.getIdByStatus(
      UserStatusEnum.ACTIVE
    )

    await this.prismaService.user.update({
      where: {
        id,
      },
      data: {
        statusId,
      },
    })
  }

  async findUserById(id: string): Promise<User> {
    const user = await this.prismaService.user.findUnique({
      where: {
        id,
      },
      include: {
        status: true,
      },
    })

    if (!user) {
      throw new UserNotFound('User not found')
    }

    const foundedUser = User.fromPersisted({
      birthday: user.birthdate,
      email: EmailVo.create(user.email),
      id: user.id,
      name: user.name,
      phone: user.phone,
      password: PasswordVo.fromHash(user.password),
      status: user.status.description as UserStatusEnum,
      cpf: CpfVo.fromPersistence(user.cpf),
    })

    return foundedUser
  }

  async updatePassword(userId: string, passwordHash: string): Promise<boolean> {
    const result = await this.prismaService.user
      .update({
        where: { id: userId },
        data: {
          password: passwordHash,
        },
      })
      .then(() => true)
      .catch((err) => {
        if ((err as PrismaClientKnownRequestError).code === 'P2025')
          return false

        throw err
      })

    return result
  }
}
