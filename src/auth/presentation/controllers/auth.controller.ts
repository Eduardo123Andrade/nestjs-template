import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Patch,
  Post,
} from '@nestjs/common'
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import {
  ActiveUserUseCase,
  RequestRecoverPasswordTokenUseCase,
  ResendActiveUserTokenUseCase,
  SignInUseCase,
  SignUpUseCase,
  UpdatePasswordUseCase,
} from 'src/auth/application'
import {
  RequestRecoverPasswordTokenResponse,
  SignInResponse,
  UpdatePasswordResponse,
} from 'src/auth/application/dtos'
import { HttpResponseDto } from 'src/shared/common/dtos'
import {
  ActiveUserDto,
  CreateUserDto,
  LoginUserDTO,
  RequestRecoverPasswordTokenDTO,
  ResendTokenRequestDto,
  UpdatePasswordDTO,
} from '../dtos'

@ApiTags('Authentication')
@Controller('auth')
@ApiResponse({
  status: HttpStatus.INTERNAL_SERVER_ERROR,
  description: 'Unexpected error',
})
export class AuthController {
  constructor(
    private readonly signUpUseCase: SignUpUseCase,
    private readonly resendActiveUserTokenUseCase: ResendActiveUserTokenUseCase,
    private readonly activeUserUseCase: ActiveUserUseCase,
    private readonly signInUseCase: SignInUseCase,
    private readonly updatePasswordUseCase: UpdatePasswordUseCase,
    private readonly requestRecoverPasswordTokenUseCase: RequestRecoverPasswordTokenUseCase
  ) {}

  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Register a new user',
    description: 'Creates a new user account and sends an activation email',
  })
  @ApiBody({
    type: CreateUserDto,
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'User created and pending activation.',
    type: HttpResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'User already exists with this email address.',
  })
  @Post('sign-up')
  async signUp(@Body() createUserDto: CreateUserDto): Promise<HttpResponseDto> {
    await this.signUpUseCase.exec(createUserDto)

    return {
      data: null,
      message:
        'Registration successful. Check your email for the activation link.',
    }
  }

  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Resend activation token',
    description: 'Resends the activation email to the user',
  })
  @ApiBody({
    type: ResendTokenRequestDto,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Token was resent successfully.',
    type: HttpResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'User not found',
  })
  @Post('resend-active-user-token')
  async resendActiveUserToken(
    @Body() resendActiveToken: ResendTokenRequestDto
  ): Promise<HttpResponseDto> {
    await this.resendActiveUserTokenUseCase.execute(resendActiveToken.email)
    return {
      data: null,
      message: 'Activation token resent successfully. Check your email.',
    }
  }

  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Activate user account',
    description:
      'Activates a user account using the token from the activation email',
  })
  @ApiBody({
    type: ActiveUserDto,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Active user successfully',
    type: HttpResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'User not found',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Token not found',
  })
  @Patch('active-user')
  async activeUser(
    @Body() activeUser: ActiveUserDto
  ): Promise<HttpResponseDto> {
    await this.activeUserUseCase.execute(activeUser.userId, activeUser.token)
    return {
      data: null,
      message: 'User activated successfully.',
    }
  }

  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Sign in',
    description: 'Authenticates a user and returns an access token',
  })
  @ApiBody({
    type: LoginUserDTO,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Login successful',
    type: SignInResponse,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Malformed email',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Inactive user or invalid credentials',
  })
  @Post('sign-in')
  async signIn(
    @Body() loginUser: LoginUserDTO
  ): Promise<HttpResponseDto<SignInResponse>> {
    const response = await this.signInUseCase.execute(loginUser)
    return {
      data: response,
      message: 'Login successful.',
    }
  }

  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Request password reset token',
    description: 'Sends a password reset token to the user email',
  })
  @ApiBody({
    type: RequestRecoverPasswordTokenDTO,
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Password reset token created and sent',
    type: RequestRecoverPasswordTokenResponse,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Malformed email',
  })
  @Post('request-recover-password-token')
  async requestRecoverPasswordToken(
    @Body() requestPasswordToken: RequestRecoverPasswordTokenDTO
  ): Promise<HttpResponseDto<RequestRecoverPasswordTokenResponse>> {
    await this.requestRecoverPasswordTokenUseCase.execute(requestPasswordToken)
    return {
      data: { sent: true },
      message: 'Sent token to email',
    }
  }

  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Update password',
    description: 'Updates user password using the reset token',
  })
  @ApiBody({
    type: UpdatePasswordDTO,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Password updated successfully',
    type: UpdatePasswordResponse,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid token or password format',
  })
  @Patch('update-password')
  async updatePassword(
    @Body() updatePasswordDto: UpdatePasswordDTO
  ): Promise<HttpResponseDto<UpdatePasswordResponse>> {
    const result = await this.updatePasswordUseCase.execute(updatePasswordDto)
    const message = result ? 'Password updated' : 'Password not updated'
    return {
      data: {
        updated: result,
      },
      message,
    }
  }
}
