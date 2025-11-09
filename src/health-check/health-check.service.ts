import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/shared/prisma/prisma.service'

@Injectable()
export class HealthCheckService {
  constructor(private readonly prismaService: PrismaService) {}

  async checkDatabaseConnection(): Promise<boolean> {
    try {
      await this.prismaService.$queryRaw`SELECT 1`
      return true
    } catch (error) {
      console.error('Database connection error:', error)
      return false
    }
  }
}
