import { Module } from '@nestjs/common'
import { ConfigModule, type ConfigType } from '@nestjs/config'
import {
  ActiveUserUseCase,
  RequestRecoverPasswordTokenUseCase,
  ResendActiveUserTokenUseCase,
  SignInUseCase,
  SignUpUseCase,
  UpdatePasswordUseCase,
} from './application'
import { jwtConfig } from './config'
import {
  ACTIVATION_TOKEN_REPOSITORY_TOKEN,
  ACTIVE_USER_TOKEN_SERVICE,
  AUTH_REPOSITORY_TOKEN,
  AUTH_TOKEN_SERVICE_TOKEN,
  HASH_PASSWORD_TOKEN,
  STATUS_LOOKUP_TOKEN,
  RECOVER_PASSWORD_TOKEN_REPOSITORY_TOKEN,
  RECOVER_PASSWORD_TOKEN_SERVICE,
} from './domain/interfaces'
import {
  ActiveUserTokenService,
  BcryptHashPassword,
  JwtService,
  PrismaActiveUserTokenRepository,
  PrismaLookupUserStatusRepository,
  PrismaRecoverPasswordTokenRepository,
  PrismaUserRepository,
} from './infrastructure'
import { AuthController } from './presentation'

import { JwtModule } from '@nestjs/jwt'
import { RecoverPasswordTokenService } from './infrastructure/services/recover-password-token.service'

@Module({
  imports: [
    ConfigModule.forFeature(jwtConfig),
    JwtModule.registerAsync({
      imports: [ConfigModule.forFeature(jwtConfig)],
      inject: [jwtConfig.KEY],
      useFactory: (jwtConfigurations: ConfigType<typeof jwtConfig>) => {
        return {
          secret: jwtConfigurations.secret,
          secretOrPrivateKey: jwtConfigurations.secret,
          signOptions: {
            expiresIn: `${jwtConfigurations.jwtTtl}s`,
          },
        }
      },
    }),
  ],
  providers: [
    SignUpUseCase,
    ResendActiveUserTokenUseCase,
    ActiveUserUseCase,
    SignInUseCase,
    BcryptHashPassword,
    UpdatePasswordUseCase,
    RequestRecoverPasswordTokenUseCase,
    RecoverPasswordTokenService,
    {
      provide: AUTH_REPOSITORY_TOKEN,
      useClass: PrismaUserRepository,
    },
    {
      provide: STATUS_LOOKUP_TOKEN,
      useClass: PrismaLookupUserStatusRepository,
    },
    {
      provide: HASH_PASSWORD_TOKEN,
      useClass: BcryptHashPassword,
    },
    {
      provide: ACTIVATION_TOKEN_REPOSITORY_TOKEN,
      useClass: PrismaActiveUserTokenRepository,
    },
    {
      provide: AUTH_TOKEN_SERVICE_TOKEN,
      useClass: JwtService,
    },
    {
      provide: ACTIVE_USER_TOKEN_SERVICE,
      useClass: ActiveUserTokenService,
    },
    {
      provide: RECOVER_PASSWORD_TOKEN_REPOSITORY_TOKEN,
      useClass: PrismaRecoverPasswordTokenRepository,
    },
    {
      provide: RECOVER_PASSWORD_TOKEN_SERVICE,
      useClass: RecoverPasswordTokenService,
    },
  ],
  controllers: [AuthController],
})
export class AuthModule {}
