import { Test, TestingModule } from '@nestjs/testing'
import { createMockUserEntity } from 'src/auth/__tests__/data'
import { JwtService } from 'src/auth/infrastructure'
import { JwtModule, JwtService as NestJwtService } from '@nestjs/jwt'
import { ConfigModule, ConfigService, type ConfigType } from '@nestjs/config'
import { ExpiredAccess } from 'src/auth/errors'
import { jwtConfig } from 'src/auth/config'

describe('JwtService', () => {
  let jwtService: JwtService
  let nestJwtService: NestJwtService
  let configService: ConfigService

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [JwtService, NestJwtService, ConfigService],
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
    }).compile()

    jwtService = moduleRef.get<JwtService>(JwtService)
    nestJwtService = moduleRef.get<NestJwtService>(NestJwtService)
    configService = moduleRef.get<ConfigService>(ConfigService)
  })
  it('should be defined', () => {
    expect(jwtService).toBeDefined()
  })

  describe('generateToken', () => {
    it('should be defined', () => {
      expect(jwtService.generateToken).toBeDefined()
    })

    it('should return a JWT token', async () => {
      const user = createMockUserEntity()
      const jwt = await jwtService.generateToken(user)
      const secret = configService.get<string>('JWT_TOKEN') ?? ''

      expect(jwt).toBeDefined()
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const payload = await nestJwtService.verifyAsync(jwt, { secret })
      expect(payload).toBeDefined()
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      expect(payload.sub).toBe(user.id)
    })
  })

  describe('validate', () => {
    it('should be defined', () => {
      expect(jwtService.validate).toBeDefined()
    })

    it('should return a payload if pass a valid jwt token', async () => {
      const user = createMockUserEntity()
      const secret = configService.get<string>('JWT_TOKEN') ?? ''
      const jwt = await nestJwtService.signAsync({ sub: user.id }, { secret })

      const payload = await jwtService.validate(jwt)

      expect(payload).toBeDefined()
      expect(payload).toHaveProperty('sub')
      expect(payload.sub).toBe(user.id)
    })

    it('should throw a ExpiredAccess error if the token is invalid', async () => {
      await expect(jwtService.validate('wrong-jwt')).rejects.toThrow(
        ExpiredAccess
      )
    })

    it('should throw a ExpiredAccess error if the token was expired', async () => {
      const user = createMockUserEntity()
      const secret = configService.get<string>('JWT_TOKEN') ?? ''
      const jwt = await nestJwtService.signAsync(
        { sub: user.id },
        { secret, expiresIn: '1ms' }
      )

      await expect(jwtService.validate(jwt)).rejects.toThrow(ExpiredAccess)
    })
  })
})
