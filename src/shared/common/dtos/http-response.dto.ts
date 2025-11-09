import { ApiProperty } from '@nestjs/swagger'

export abstract class HttpResponseDto<T = unknown> {
  // Use abstract class properties (or initialize them)

  @ApiProperty({
    description: 'Response data',
    nullable: true,
  })
  abstract data: T | null | undefined

  @ApiProperty({ description: 'Response message' })
  abstract message: string
}
