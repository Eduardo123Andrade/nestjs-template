import { PrismaService } from 'src/shared/prisma/prisma.service'
import { createMockUserEntity } from './mock-users.factory'
import { User } from 'src/auth/domain/entities'

export const createMockUserOnDb = async (
  prismaService: PrismaService
): Promise<User> => {
  const user = createMockUserEntity()

  const status = await prismaService.userStatus.findFirst({
    where: { description: 'INACTIVE' },
  })

  expect(status).toBeDefined()
  expect(status).not.toBeNull()

  if (!status) throw new Error('Status INACTIVE not found in DB')

  await prismaService.user.create({
    data: {
      id: user.id,
      name: user.name,
      email: user.email.value,
      password: user.password.value,
      birthday: user.birthday,
      phone: user.phone,
      surname: user.surname,
      userStatusId: status.id,
    },
  })
  return user
}
