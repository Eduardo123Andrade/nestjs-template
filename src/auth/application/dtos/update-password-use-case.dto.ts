import { ApiProperty } from '@nestjs/swagger'

export class UpdatePasswordResponse {
  @ApiProperty({
    description: 'Indicates whether the password was successfully updated',
    example: true,
  })
  updated: boolean
}
