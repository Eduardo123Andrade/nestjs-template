import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString, IsUUID, Length } from 'class-validator'

export class ActiveUserDto {
  @ApiProperty({
    type: String,
    description: 'Activation token (6 digits)',
    example: '123456',
  })
  @IsString()
  @IsNotEmpty()
  @Length(6)
  token: string

  @ApiProperty({
    type: String,
    description: 'User ID in UUID v7 format',
  })
  @IsUUID(7)
  @IsNotEmpty()
  userId: string
}
