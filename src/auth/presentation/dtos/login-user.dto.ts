import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsNotEmpty, IsString } from 'class-validator'

export class LoginUserDTO {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({
    type: String,
    description: 'User email address',
    example: 'test@test.com',
  })
  email: string

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'User password',
    example: 'SecurePassword123!',
  })
  password: string
}
