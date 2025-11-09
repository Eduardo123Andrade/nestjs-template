import { Inject, Injectable } from '@nestjs/common'
import {
  AUTH_REPOSITORY_TOKEN,
  AUTH_TOKEN_SERVICE_TOKEN,
  type IAuthTokenService,
  type IAuthRepository,
  HASH_PASSWORD_TOKEN,
  type IHashPassword,
} from 'src/auth/domain/interfaces'
import { EmailVo } from 'src/auth/domain/value-objects'
import { LoginUserDTO } from 'src/auth/presentation/dtos'
import { SignInResponse } from 'src/auth/application/dtos'
import { InvalidCredential } from 'src/auth/errors'
import { UserNotFound } from 'src/shared/errors'

@Injectable()
export class SignInUseCase {
  constructor(
    @Inject(AUTH_REPOSITORY_TOKEN)
    private readonly userRepository: IAuthRepository,

    @Inject(HASH_PASSWORD_TOKEN)
    private readonly hashPasswordService: IHashPassword,

    @Inject(AUTH_TOKEN_SERVICE_TOKEN)
    private readonly authTokenService: IAuthTokenService
  ) {}

  async execute(loginDto: LoginUserDTO): Promise<SignInResponse> {
    const emailVo = EmailVo.create(loginDto.email)

    const user = await this.userRepository
      .findUserByEmail(emailVo.value)
      .catch((error) => {
        if (error instanceof UserNotFound) {
          throw new InvalidCredential()
        }
        throw error
      })

    const isValidPassword = await user.validatePassword(
      loginDto.password,
      this.hashPasswordService
    )

    if (!isValidPassword) {
      throw new InvalidCredential()
    }

    user.ensureIsActive()

    const token = await this.authTokenService.generateToken(user)

    return {
      userName: user.name,
      accessToken: token,
    }
  }
}
