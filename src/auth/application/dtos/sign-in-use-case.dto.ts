import { ApiProperty } from '@nestjs/swagger'

export class SignInResponse {
  @ApiProperty({
    description: 'JWT access token for authenticated requests',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  accessToken: string

  @ApiProperty({
    description: 'Name of the authenticated user',
    example: 'John Doe',
  })
  userName: string
}
