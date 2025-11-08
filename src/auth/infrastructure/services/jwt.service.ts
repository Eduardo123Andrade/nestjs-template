import { Inject, Injectable } from '@nestjs/common'
import { type ConfigType } from '@nestjs/config'
import { JwtService as NestJwtService } from '@nestjs/jwt'
import { jwtConfig } from 'src/auth/config'
import { User } from 'src/auth/domain/entities'
import { AuthTokenPayload, IAuthTokenService } from 'src/auth/domain/interfaces'
import { ExpiredAccess } from 'src/auth/errors'

@Injectable()
export class JwtService implements IAuthTokenService {
  private secret: string
  constructor(
    private readonly nestJwtService: NestJwtService,
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>
  ) {
    this.secret = this.jwtConfiguration.secret
  }

  async generateToken(user: User) {
    const payload = { sub: user.id }

    const token = await this.nestJwtService.signAsync(payload, {
      secret: this.secret,
    })

    return token
  }

  async validate(token: string) {
    const payload = await this.nestJwtService
      .verifyAsync<AuthTokenPayload>(token, {
        secret: this.secret,
      })
      .catch(() => {
        throw new ExpiredAccess()
      })

    return payload
  }
}
