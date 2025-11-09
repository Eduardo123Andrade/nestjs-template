import { Test, TestingModule } from '@nestjs/testing'
import { ActiveUserUseCase } from 'src/auth/application'
import {
  ACTIVE_USER_TOKEN_SERVICE,
  AUTH_REPOSITORY_TOKEN,
} from 'src/auth/domain/interfaces'
import { ActiveUserTokenNotFound } from 'src/auth/errors'
import { UserNotFound } from 'src/shared/errors'

const USER_ID_MOCK = 'user-id-123'
const TOKEN_MOCK = '123456'

const activeUserTokenServiceMock = {
  find: jest.fn().mockResolvedValue({ userId: USER_ID_MOCK, id: TOKEN_MOCK }),
}

const authRepositoryMock = {
  findUserById: jest.fn().mockResolvedValue({ id: USER_ID_MOCK }),
  activateUser: jest.fn(),
}

describe('ActiveUserUseCase', () => {
  let activeUserUseCase: ActiveUserUseCase

  beforeEach(async () => {
    jest.clearAllMocks()
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        ActiveUserUseCase,
        { provide: AUTH_REPOSITORY_TOKEN, useValue: authRepositoryMock },
        {
          provide: ACTIVE_USER_TOKEN_SERVICE,
          useValue: activeUserTokenServiceMock,
        },
      ],
    }).compile()

    activeUserUseCase = moduleRef.get<ActiveUserUseCase>(ActiveUserUseCase)
  })

  it('should be defined', () => {
    expect(activeUserUseCase).toBeDefined()
    expect(activeUserUseCase.execute).toBeDefined()
  })

  it('should active the user', async () => {
    const userId = USER_ID_MOCK
    const tokenId = TOKEN_MOCK

    await expect(
      activeUserUseCase.execute(userId, tokenId)
    ).resolves.not.toThrow()

    expect(authRepositoryMock.findUserById).toHaveBeenCalled()
    expect(authRepositoryMock.findUserById).toHaveBeenCalledTimes(1)
    expect(authRepositoryMock.findUserById).toHaveBeenCalledWith(userId)

    expect(activeUserTokenServiceMock.find).toHaveBeenCalled()
    expect(activeUserTokenServiceMock.find).toHaveBeenCalledTimes(1)
    expect(activeUserTokenServiceMock.find).toHaveBeenCalledWith(tokenId)

    expect(authRepositoryMock.activateUser).toHaveBeenCalled()
    expect(authRepositoryMock.activateUser).toHaveBeenCalledTimes(1)
    expect(authRepositoryMock.activateUser).toHaveBeenCalledWith(userId)
  })

  it('should throw UserNotFound', async () => {
    const userId = 'wrong-user-id'

    authRepositoryMock.findUserById.mockRejectedValueOnce(
      new UserNotFound('User not found')
    )

    await expect(activeUserUseCase.execute(userId, TOKEN_MOCK)).rejects.toThrow(
      UserNotFound
    )

    expect(activeUserTokenServiceMock.find).not.toHaveBeenCalled()
    expect(authRepositoryMock.activateUser).not.toHaveBeenCalled()
  })

  it('should throw ActiveUserTokenNotFound if the token is not found', async () => {
    const wrongToken = 'wrong-token'
    activeUserTokenServiceMock.find.mockRejectedValueOnce(
      new ActiveUserTokenNotFound()
    )

    await expect(
      activeUserUseCase.execute(USER_ID_MOCK, wrongToken)
    ).rejects.toThrow(ActiveUserTokenNotFound)

    expect(authRepositoryMock.findUserById).toHaveBeenCalled()
    expect(authRepositoryMock.activateUser).not.toHaveBeenCalled()
  })

  it('should throw ActiveUserTokenNotFound if the token do not belong to this user', async () => {
    activeUserTokenServiceMock.find.mockResolvedValue({
      userId: 'new-user-id-123',
      id: TOKEN_MOCK,
    })

    await expect(
      activeUserUseCase.execute(USER_ID_MOCK, TOKEN_MOCK)
    ).rejects.toThrow(ActiveUserTokenNotFound)

    expect(authRepositoryMock.findUserById).toHaveBeenCalled()
    expect(activeUserTokenServiceMock.find).toHaveBeenCalled()
    expect(authRepositoryMock.activateUser).not.toHaveBeenCalled()
  })
})
