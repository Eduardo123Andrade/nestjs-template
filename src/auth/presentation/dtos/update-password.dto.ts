import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsString, Matches } from 'class-validator'

const STRONG_PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,64}$/

export class UpdatePasswordDTO {
  @IsEmail()
  @ApiProperty({
    description: 'Email address of the user',
    example: 'teste@teste.com',
    type: String,
  })
  email: string

  @IsString()
  @ApiProperty({
    description: 'token sent to email',
    example: 'teste@teste.com',
    type: String,
  })
  token: string

  @IsString()
  @Matches(STRONG_PASSWORD_REGEX, {
    message: 'Password must meet complexity requirements.',
  })
  @ApiProperty({
    description:
      'Password of the user. Must be 8-64 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.',
    example: 'StrongP@ss123',
    type: String,
  })
  password: string

  @IsString()
  @Matches(STRONG_PASSWORD_REGEX, {
    message: 'Confirm password must meet complexity requirements.',
  })
  @ApiProperty({
    description:
      'confirmPassword of the user. Must be 8-64 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.',
    example: 'StrongP@ss123',
    type: String,
  })
  confirmPassword: string
}
