// TODO - configure ESLint properly to avoid the need for these disables

import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  // 1. Abre a conexão com o banco de dados
  async onModuleInit() {
    await this.$connect()
  }

  // 2. Fecha a conexão quando a aplicação é destruída
  async onModuleDestroy() {
    await this.$disconnect()
  }
}
