import { ApiProperty } from '@nestjs/swagger'
import { HttpResponseDto } from 'src/shared/common/dtos'

class HealthCheckData {
  @ApiProperty({
    description: 'Database is connected',
    example: true,
    type: Boolean,
  })
  database: boolean
}

export class HealthCheckResponseDto extends HttpResponseDto<HealthCheckData> {
  @ApiProperty({
    description: 'Health check data',
    type: HealthCheckData,
  })
  data: HealthCheckData

  @ApiProperty({
    description: 'Health check message',
    example: 'Health check successful',
    type: String,
  })
  message: string
}
