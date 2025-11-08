import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { ConsoleLogger } from '@nestjs/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { apiReference } from '@scalar/nestjs-api-reference'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  const config = new DocumentBuilder()
    .setTitle('Template_example api doc')
    .setDescription('The template_example api descriptions')
    .setVersion('1.0')
    .build()

  const documentFactory = () => SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api', app, documentFactory)

  const document = documentFactory()

  app.use(
    '/reference',
    apiReference({
      content: document,
      theme: 'kepler',
    })
  )

  await app.listen(process.env.PORT ?? 3000).then(() => {
    const logger = new ConsoleLogger()
    logger.log(
      `Application is running on: http://localhost:${process.env.PORT ?? 3000}`
    )
    const baseUrl = `http://localhost:${process.env.PORT ?? 3000}`

    logger.log(
      `Documentation api doc is running on: ${baseUrl}/api \n or ${baseUrl}/reference`
    )
  })
}

bootstrap()
