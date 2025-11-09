import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsNotEmpty } from 'class-validator'

export class RequestRecoverPasswordTokenDTO {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Email address to send the password reset token',
    example: 'user@example.com',
  })
  email: string
}
