import { User } from 'src/auth/domain/entities'
import { CpfVo, EmailVo, PasswordVo } from 'src/auth/domain/value-objects'
import { UserStatusEnum } from 'src/auth/utilities'

const FAKE_HASH_PREFIX = 'TEST_HASH_'
const FAKE_HASH_SUFFIX =
  '123456789123456789123456789123456789123456789123456789'
const FAKE_EMAIL_BASE = 'user.mock'

export const createMockUserEntityFromDb = (status = UserStatusEnum.ACTIVE) => {
  const emailVO = EmailVo.create(`${FAKE_EMAIL_BASE}@test.com`)
  const hashedPasswordVO = PasswordVo.fromHash(
    `${FAKE_HASH_PREFIX}password${FAKE_HASH_SUFFIX}`
  )

  return User.fromPersisted({
    email: emailVO,
    password: hashedPasswordVO,
    name: 'Mock',
    cpf: CpfVo.fromPersistence('11144477735'),
    phone: '1234567890',
    birthday: new Date('2000-01-01'),
    status,
    id: '0199f713-4c6f-77bd-ae89-350c99c4f05f',
  })
}
