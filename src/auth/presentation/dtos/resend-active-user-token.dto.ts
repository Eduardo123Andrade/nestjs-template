import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsNotEmpty } from 'class-validator'

export class ResendTokenRequestDto {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Email address to resend the activation token',
    example: 'user@example.com',
  })
  email: string
}
