import { Controller, Get, HttpStatus } from '@nestjs/common'
import { HealthCheckService } from './health-check.service'
import { HealthCheckResponseDto } from './dtos'
import { ApiResponse } from '@nestjs/swagger'

@Controller('health-check')
@ApiResponse({
  status: HttpStatus.INTERNAL_SERVER_ERROR,
  description: 'Unexpected error',
})
export class HealthCheckController {
  constructor(private readonly healthCheckService: HealthCheckService) {}

  @Get()
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Health check status',
    type: HealthCheckResponseDto,
  })
  async check(): Promise<HealthCheckResponseDto> {
    const dbStatus = await this.healthCheckService.checkDatabaseConnection()
    return {
      data: { database: dbStatus },
      message: 'Health check successful',
    }
  }
}
