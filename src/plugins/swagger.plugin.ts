// import { FastifyInstance } from 'fastify'
// import swagger from '@fastify/swagger'
// import swaggerUi from '@fastify/swagger-ui'

// export const registerSwagger = async (app: FastifyInstance) => {
//   await app.register(swagger, {
//     swagger: {
//       info: {
//         title: 'API Documentation',
//         description: 'API documentation using Swagger',
//         version: '1.0.0',
//       },
//       host: 'localhost',
//       schemes: ['http'],
//       consumes: ['application/json'],
//       produces: ['application/json'],
//       tags: [{ name: 'default', description: 'Default endpoints' }],
//       securityDefinitions: {
//         apiKey: {
//           type: 'apiKey',
//           name: 'apiKey',
//           in: 'header',
//         },
//       },
//     },
//   })

//   await app.register(swaggerUi, {
//     routePrefix: '/docs',
//     uiConfig: {
//       docExpansion: 'list',
//       deepLinking: true
//     }
//   })
// }
