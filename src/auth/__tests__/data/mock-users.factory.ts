import { User } from 'src/auth/domain/entities'
import { CpfVo, EmailVo, PasswordVo } from 'src/auth/domain/value-objects'

const FAKE_HASH_PREFIX = 'TEST_HASH_'
const FAKE_HASH_SUFFIX =
  '123456789123456789123456789123456789123456789123456789'
const FAKE_EMAIL_BASE = 'user.mock'

export const createMockUserEntity = () => {
  const emailVO = EmailVo.create(`${FAKE_EMAIL_BASE}@test.com`)
  const hashedPasswordVO = PasswordVo.fromHash(
    `${FAKE_HASH_PREFIX}password${FAKE_HASH_SUFFIX}`
  )

  return User.create({
    email: emailVO,
    password: hashedPasswordVO,
    name: 'Mock',
    cpf: CpfVo.create('11144477735'),
    phone: '1234567890',
    birthday: new Date('2000-01-01'),
  })
}
