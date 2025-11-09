import { User } from 'src/auth/domain/entities'
import { IHashPassword } from 'src/auth/domain/interfaces'
import { CpfVo, EmailVo, PasswordVo } from 'src/auth/domain/value-objects'
import { PrismaService } from 'src/shared/prisma/prisma.service'

interface ExtraData {
  email: string
  password: string
}

export const createUserOnDb = async (
  prismaService: PrismaService,
  hashService: IHashPassword,
  data: ExtraData
): Promise<User> => {
  const emailVO = EmailVo.create(`${data.email}`)
  const hashedPasswordVO = await PasswordVo.create(data.password).hash(
    hashService
  )

  const user = User.create({
    email: emailVO,
    password: hashedPasswordVO,
    name: 'Mock',
    cpf: CpfVo.create('11144477735'),
    phone: '1234567890',
    birthday: new Date('2000-01-01'),
  })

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
      birthdate: user.birthday,
      phone: user.phone,
      cpf: user.cpf.value,
      statusId: status.id,
    },
  })
  return user
}
