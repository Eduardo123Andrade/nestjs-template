import { Inject, Injectable } from '@nestjs/common'
import {
  AUTH_REPOSITORY_TOKEN,
  HASH_PASSWORD_TOKEN,
  type IHashPassword,
  type IAuthRepository,
  RECOVER_PASSWORD_TOKEN_SERVICE,
  type IRecoverPasswordTokenService,
} from 'src/auth/domain/interfaces'
import { EmailVo, PasswordVo } from 'src/auth/domain/value-objects'
import { InvalidCredential, NoMatchPasswordError } from 'src/auth/errors'
import { UpdatePasswordDTO } from 'src/auth/presentation/dtos'
import { UserNotFound } from 'src/shared/errors'

@Injectable()
export class UpdatePasswordUseCase {
  constructor(
    @Inject(AUTH_REPOSITORY_TOKEN)
    private readonly authUserRepository: IAuthRepository,
    @Inject(HASH_PASSWORD_TOKEN)
    private readonly hashPassword: IHashPassword,
    @Inject(RECOVER_PASSWORD_TOKEN_SERVICE)
    private readonly recoverPasswordTokenService: IRecoverPasswordTokenService
  ) {}

  async execute(updatePasswordDto: UpdatePasswordDTO): Promise<boolean> {
    const emailVo = EmailVo.create(updatePasswordDto.email)
    const passwordVo = PasswordVo.create(updatePasswordDto.password)
    const confirmPasswordVo = PasswordVo.create(
      updatePasswordDto.confirmPassword
    )

    if (passwordVo.value !== confirmPasswordVo.value) {
      throw new NoMatchPasswordError()
    }

    const user = await this.authUserRepository
      .findUserByEmail(emailVo.value)
      .then((data) => data)
      .catch((err) => {
        if (err instanceof UserNotFound) {
          throw new InvalidCredential()
        }
        throw err
      })

    await this.recoverPasswordTokenService.validateToken(
      user.id,
      updatePasswordDto.token
    )

    const hashedPasswordVo = await passwordVo.hash(this.hashPassword)

    const result = await this.authUserRepository.updatePassword(
      user.id,
      hashedPasswordVo.value
    )

    return result
  }
}
