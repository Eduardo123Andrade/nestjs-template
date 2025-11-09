/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { MailerService } from '@nestjs-modules/mailer'
import { INestApplication } from '@nestjs/common'
import { Test, TestingModule } from '@nestjs/testing'
import { AppModule } from 'src/app.module'
import {
  activeUserOnDb,
  createRecoverPasswordTokenOnDb,
  createUserOnDb,
  findUserByIdOnDb,
} from 'src/auth/__tests__/data'
import { BcryptHashPassword } from 'src/auth/infrastructure'
import { PrismaService } from 'src/shared/prisma/prisma.service'
import request from 'supertest'
import { App } from 'supertest/types'

const MOCK_USER = {
  name: 'John Doe',
  email: 'teste@teste.com',
  password: 'StrongP@ssw0rd!',
  birthday: '1990-01-01T00:00:00.000Z',
  phone: '1234567890',
  surname: 'Doe',
  cpf: '11144477735',
}

const mockMailerTransport = {
  sendMail: jest.fn().mockResolvedValue(true), // Simula o sucesso do envio
}

describe('AuthController (e2e)', () => {
  let app: INestApplication<App>
  let prismaService: PrismaService
  let bcryptHashPassword: BcryptHashPassword

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(MailerService)
      .useValue(mockMailerTransport)
      .compile()

    app = moduleFixture.createNestApplication()

    prismaService = moduleFixture.get<PrismaService>(PrismaService)
    bcryptHashPassword =
      moduleFixture.get<BcryptHashPassword>(BcryptHashPassword)

    await app.init()
  })

  beforeEach(async () => {
    await prismaService.user.deleteMany()
  })

  afterAll(async () => {
    await prismaService.$disconnect()
    await app.close()
  })

  it('should be implemented', () => {
    expect(app).toBeDefined()
  })

  describe('/auth/sign-up', () => {
    it('/auth/sign-up (POST)', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/sign-up')
        .send(MOCK_USER)

      expect(response.status).toBe(201)
      expect(response.body).toEqual({
        data: null,
        message:
          'Registration successful. Check your email for the activation link.',
      })

      const savedUser = await prismaService.user.findUnique({
        where: { email: MOCK_USER.email },
        include: { status: true },
      })

      expect(savedUser).toBeDefined()
      expect(savedUser?.status.description).toBe('INACTIVE')
      expect(mockMailerTransport.sendMail).toHaveBeenCalledTimes(1)
    })

    it('/auth/signup (POST) should return 409 Conflict for duplicate email', async () => {
      await request(app.getHttpServer())
        .post('/auth/sign-up')
        .send(MOCK_USER)
        .expect(201)

      await request(app.getHttpServer())
        .post('/auth/sign-up')
        .send(MOCK_USER)
        .expect(409)
    })
  })

  describe('/auth/resend-active-user-token', () => {
    it('/auth/resend-active-user-token (POST) should resend activation token', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/sign-up')
        .send(MOCK_USER)

      expect(response.status).toBe(201)

      const resendResponse = await request(app.getHttpServer())
        .post('/auth/resend-active-user-token')
        .send({ email: MOCK_USER.email })

      expect(resendResponse.status).toBe(200)
    })

    it('/auth/resend-active-user-token (POST) should return 404 for non-existent email', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/resend-active-user-token')
        .send({ email: 'Test@test.com' })

      expect(response.status).toBe(404)
      expect(response.body).toHaveProperty('message')
      expect(response.body.message).toEqual('User not found')
    })

    it('/auth/resend-active-user-token (POST) should return 400 for invalid email format', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/resend-active-user-token')
        .send({ email: 'invalid-email' })

      expect(response.status).toBe(400)
      expect(response.body).toHaveProperty('message')
    })
  })

  describe('/auth/active-user', () => {
    it('/auth/active-user (PATCH)', async () => {
      const createUserResponse = await request(app.getHttpServer())
        .post('/auth/sign-up')
        .send(MOCK_USER)

      expect(createUserResponse.status).toBe(201)

      const savedUser = await prismaService.user.findUnique({
        where: { email: MOCK_USER.email },
        include: { status: true },
      })

      expect(savedUser).toBeDefined()
      expect(savedUser?.status.description).toBe('INACTIVE')

      const savedToken = await prismaService.activeUserToken.findFirst({
        where: { userId: savedUser?.id },
      })
      expect(savedToken).toBeDefined()

      await request(app.getHttpServer())
        .patch('/auth/active-user')
        .send({ token: savedToken?.token, userId: savedUser?.id })
        .expect(200)

      const updatedUser = await prismaService.user.findFirst({
        where: { id: savedUser?.id },
        include: { status: true },
      })

      expect(updatedUser).toBeDefined()
      expect(updatedUser?.status.description).toBe('ACTIVE')
    })

    it('/auth/active-user (PATCH) should return 404 Not Found for not found user', async () => {
      const createUserResponse = await request(app.getHttpServer())
        .post('/auth/sign-up')
        .send(MOCK_USER)

      expect(createUserResponse.status).toBe(201)

      const savedUser = await prismaService.user.findUnique({
        where: { email: MOCK_USER.email },
        include: { status: true },
      })

      const savedToken = await prismaService.activeUserToken.findFirst({
        where: { userId: savedUser?.id },
      })

      await request(app.getHttpServer())
        .patch('/auth/active-user')
        .send({
          token: savedToken?.token,
          userId: '0199d538-5329-70c4-b254-bca49abdc8d6',
        })
        .expect(404)
    })

    it('/auth/active-user (PATCH) should return 404 Not Found for not found token', async () => {
      const createUserResponse = await request(app.getHttpServer())
        .post('/auth/sign-up')
        .send(MOCK_USER)

      expect(createUserResponse.status).toBe(201)

      const savedUser = await prismaService.user.findUnique({
        where: { email: MOCK_USER.email },
        include: { status: true },
      })

      await request(app.getHttpServer())
        .patch('/auth/active-user')
        .send({
          token: '000000',
          userId: savedUser?.id,
        })
        .expect(404)
    })
  })

  describe('/auth/sign-in', () => {
    it('/auth/sign-in (POST)', async () => {
      const user = await createUserOnDb(prismaService, bcryptHashPassword, {
        password: 'StrongP@ssw0rd!',
        email: 'test@test.com',
      })

      await activeUserOnDb(user, prismaService)

      const response = await request(app.getHttpServer())
        .post('/auth/sign-in')
        .send({ password: 'StrongP@ssw0rd!', email: 'test@test.com' })

      expect(response.status).toBe(200)
      expect(response.body).toBeDefined()
      expect(response.body.data).toBeDefined()
      expect(response.body.data).toHaveProperty('accessToken')
      expect(response.body.data.userName).toBe(user.name)
    })

    it('/auth/sign-in (POST) should return 400 for invalid email format', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/sign-in')
        .send({ email: 'invalid-email', password: 'StrongP@ssw0rd!' })

      expect(response.status).toBe(400)
      expect(response.body).toHaveProperty('message')
    })

    it('/auth/sign-in (POST) should return 400 for user not found', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/sign-in')
        .send({ email: 'non-exists@email.com', password: 'StrongP@ssw0rd!' })

      expect(response.status).toBe(401)
      expect(response.body).toHaveProperty('message')
    })

    it('/auth/sign-in (POST) should return 400 for failed authentication', async () => {
      const user = await createUserOnDb(prismaService, bcryptHashPassword, {
        password: 'StrongP@ssw0rd!',
        email: 'test@test.com',
      })

      const response = await request(app.getHttpServer())
        .post('/auth/sign-in')
        .send({ email: user.email.value, password: 'SOME_PASSWORD' })

      expect(response.status).toBe(401)
      expect(response.body).toHaveProperty('message')
    })

    it('/auth/sign-in (POST) should return 400 for inactive user', async () => {
      const user = await createUserOnDb(prismaService, bcryptHashPassword, {
        password: 'StrongP@ssw0rd!',
        email: 'test@test.com',
      })

      const response = await request(app.getHttpServer())
        .post('/auth/sign-in')
        .send({ email: user.email.value, password: 'StrongP@ssw0rd!' })

      expect(response.status).toBe(401)
      expect(response.body).toHaveProperty('message')
    })
  })

  describe('/auth/request-recover-password-token', () => {
    it('/auth/request-recover-password-token (POST)', async () => {
      const email = 'test@test.com'
      const user = await createUserOnDb(prismaService, bcryptHashPassword, {
        email,
        password: 'StrongP@ssw0rd!',
      })

      const response = await request(app.getHttpServer())
        .post('/auth/request-recover-password-token')
        .send({ email: user.email })

      expect(response).toBeDefined()
      expect(response.status).not.toBe(404)
    })

    it('/auth/request-recover-password-token (POST) should return 400 for invalid email format', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/request-recover-password-token')
        .send({ email: 'invalid-email' })

      expect(response.status).toBe(400)
      expect(response.body).toHaveProperty('message')
    })

    it('/auth/request-recover-password-token (POST) should return 404 for user not found', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/request-recover-password-token')
        .send({ email: 'non-exists@email.com' })

      expect(response.status).toBe(404)
      expect(response.body).toHaveProperty('message')
    })
  })

  describe('/auth/update-password', () => {
    it('should return true, if the password is updated', async () => {
      const user = await createUserOnDb(prismaService, bcryptHashPassword, {
        email: 'test@test.com',
        password: 'StrongP@ssw0d!',
      })

      const token = await createRecoverPasswordTokenOnDb(user, prismaService)

      const newPassword = 'B1gP@ss0wrd!'

      const response = await request(app.getHttpServer())
        .patch('/auth/update-password')
        .send({
          email: user.email.value,
          token: `${token.token}`,
          confirmPassword: newPassword,
          password: newPassword,
        })

      const newUserData = await findUserByIdOnDb(user.id, prismaService)

      const isValidPassword = await newUserData.validatePassword(
        newPassword,
        bcryptHashPassword
      )

      expect(response).toBeDefined()
      expect(response.status).toBe(200)
      expect(isValidPassword).toBe(true)
      expect(response.body).toBeDefined()
      expect(response.body).toHaveProperty('data')
      expect(response.body.data.updated).toBe(true)
      expect(response.body).toHaveProperty('message')
      expect(response.body.message).toBe('Password updated')
    })

    it('should return 400, if the password is weak', async () => {
      const response = await request(app.getHttpServer())
        .patch('/auth/update-password')
        .send({
          email: 'test@test.com.br',
          token: '123',
          confirmPassword: 'weak',
          password: 'StrongP@ssw0d!',
        })

      expect(response).toBeDefined()
      expect(response.status).toBe(400)
      expect(response.body).toBeDefined()
    })

    it('should return 400, if the confirmPassword is weak', async () => {
      const response = await request(app.getHttpServer())
        .patch('/auth/update-password')
        .send({
          email: 'test@test.com.br',
          token: '123',
          confirmPassword: 'StrongP@ssw0d!',
          password: 'weak',
        })

      expect(response).toBeDefined()
      expect(response.status).toBe(400)
      expect(response.body).toBeDefined()
    })

    it('should return 400, if the email is not valid', async () => {
      const response = await request(app.getHttpServer())
        .patch('/auth/update-password')
        .send({
          email: 'invalid-email',
          token: '123',
          confirmPassword: 'StrongP@ssw0d!',
          password: 'StrongP@ssw0d!',
        })

      expect(response).toBeDefined()
      expect(response.status).toBe(400)
      expect(response.body).toBeDefined()
    })

    it('should return 400, if the password doesnt match with confirmPassword', async () => {
      const response = await request(app.getHttpServer())
        .patch('/auth/update-password')
        .send({
          email: 'test@test.com',
          token: '123',
          confirmPassword: 'StrgP@ssw0!',
          password: 'StrongP@ssw0d!',
        })

      expect(response).toBeDefined()
      expect(response.status).toBe(400)
      expect(response.body).toBeDefined()
    })

    describe('expired token', () => {
      beforeAll(() => {
        const INITIAL_TIME = new Date('2025-10-25T12:00:00.000Z')
        jest.useFakeTimers()
        jest.setSystemTime(INITIAL_TIME)
      })

      afterAll(() => {
        jest.useRealTimers()
      })

      it('should return 401, it the token expired', async () => {
        const user = await createUserOnDb(prismaService, bcryptHashPassword, {
          email: 'test@test.com',
          password: 'StrongP@ssw0d!',
        })

        const token = await createRecoverPasswordTokenOnDb(
          user,
          prismaService,
          3
        )

        const newPassword = 'B1gP@ss0wrd'
        jest.advanceTimersByTime(5_000)

        const response = await request(app.getHttpServer())
          .patch('/auth/update-password')
          .send({
            email: user.email.value,
            token: `${token.token}`,
            confirmPassword: newPassword,
            password: newPassword,
          })

        expect(response).toBeDefined()
        expect(response.status).toBe(401)
        expect(response.body).toBeDefined()
      })
    })
  })
})
