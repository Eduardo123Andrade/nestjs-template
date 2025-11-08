import { ApiProperty } from '@nestjs/swagger'

export class RequestUpdatePasswordTokenResponse {
  @ApiProperty({
    description:
      'Indicates whether the password reset token email was successfully sent',
    example: true,
  })
  sent: boolean
}
