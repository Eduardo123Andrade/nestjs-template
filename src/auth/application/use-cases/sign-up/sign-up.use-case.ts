import { Inject, Injectable } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import { ActiveUserToken, User } from 'src/auth/domain/entities'
import {
  AUTH_REPOSITORY_TOKEN,
  HASH_PASSWORD_TOKEN,
  type IAuthRepository,
  type IHashPassword,
} from 'src/auth/domain/interfaces'
import { CpfVo, EmailVo, PasswordVo } from 'src/auth/domain/value-objects'
import { CreateUserDto } from 'src/auth/presentation/dtos'
import { EventName, UserCreatedEvent } from 'src/shared/contracts'
import { UserAlreadyExists, UserNotFound } from 'src/shared/errors'

@Injectable()
export class SignUpUseCase {
  constructor(
    @Inject(AUTH_REPOSITORY_TOKEN)
    private readonly userRepository: IAuthRepository,

    @Inject(HASH_PASSWORD_TOKEN)
    private readonly hashService: IHashPassword,

    private readonly eventEmitter: EventEmitter2
  ) {}

  public async exec(userDto: CreateUserDto) {
    const userAlreadyExists = await this.userRepository
      .findUserByEmail(userDto.email)
      .catch((error) => {
        if (!(error instanceof UserNotFound)) {
          throw error
        }
        return null
      })

    if (userAlreadyExists) {
      throw new UserAlreadyExists('User already exists')
    }

    const email = EmailVo.create(userDto.email)
    const passwordVo = PasswordVo.create(userDto.password)
    const hashedPasswordVo = await passwordVo.hash(this.hashService)
    const cpf = CpfVo.create(userDto.cpf)

    const user = User.create({
      name: userDto.name,
      phone: userDto.phone,
      birthday: userDto.birthday,
      email,
      password: hashedPasswordVo,
      cpf,
    })

    const token = ActiveUserToken.create(user.id)

    await this.userRepository.save(user, token)

    const userCreatedEvent = new UserCreatedEvent(
      user.id,
      user.email.value,
      user.name,
      `${token.token}`
    )

    this.eventEmitter.emit(EventName.USER_CREATED, userCreatedEvent)
  }
}
