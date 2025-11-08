import { Module, ValidationPipe } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { APP_FILTER, APP_PIPE } from '@nestjs/core'
import { AuthModule } from './auth/auth.module'
import { HealthCheckModule } from './health-check/health-check.module'
import { DomainExceptionFilter } from './shared/filters'
import { SharedModule } from './shared/shared.module'
import { envSchema } from './config'
import { NotificationModule } from './notification/notification.module'
import { EventEmitterModule } from '@nestjs/event-emitter'

@Module({
  imports: [
    EventEmitterModule.forRoot(),
    ConfigModule.forRoot({ validationSchema: envSchema }),
    HealthCheckModule,
    SharedModule,
    AuthModule,
    NotificationModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: DomainExceptionFilter,
    },
    {
      provide: APP_PIPE,
      useClass: ValidationPipe,
    },
  ],
})
export class AppModule {}
