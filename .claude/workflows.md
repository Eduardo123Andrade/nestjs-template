# Common Development Workflows

## Adding a New Use Case

1. Create use case in `application/use-cases/[feature-name]/`
2. Define input/output DTOs in `application/dtos/`
3. Inject required repositories/services via tokens
4. Implement business logic
5. Add unit tests in `__tests__/unit/application/use-cases/`
6. Register in feature module providers
7. Expose via controller if needed

## Adding a New Entity

1. Create entity in `domain/entities/`
2. Add factory methods: `create()`, `fromPersisted()`
3. Implement business logic methods
4. Add `toPersistence()` for database mapping
5. Update Prisma schema if needed
6. Create migration: `yarn prisma:migrate:dev`
7. Update repository implementation
8. Add unit tests in `__tests__/unit/domain/entities/`

## Adding Event-Driven Features

1. Define event class in `src/shared/contracts/events/`
2. Add event name to `src/shared/contracts/enums/event-name.enum.ts`
3. Emit event in use case: `this.eventEmitter.emit(EventName.X, new XEvent())`
4. Create listener in `src/notification/listener/[event-name]/`
5. Use `@OnEvent(EventName.X)` decorator
6. Register listener in NotificationModule providers

## Database Schema Changes

1. Update `prisma/schema.prisma`
2. Run `yarn prisma:migrate:dev` (creates migration + applies it)
3. Run `yarn prisma:generate` (regenerates Prisma client)
4. Update repository implementations
5. Update entity `toPersistence()` and `fromPersisted()` methods
6. Update seed file if needed (`prisma/seed.ts`)

## Adding a New API Endpoint

1. Create DTO in `presentation/dtos/` with validation decorators
2. Add `@ApiProperty` decorators for Swagger documentation
3. Create or update controller in `presentation/controllers/`
4. Add `@ApiOperation`, `@ApiBody`, and `@ApiResponse` decorators
5. Inject and call the appropriate use case
6. Return `HttpResponseDto` for consistent response format
7. Add unit tests for the controller
8. Add E2E tests for the endpoint

## Adding Custom Validation

1. Create validator in `presentation/validators/`
2. Implement `ValidatorConstraintInterface`
3. Use `@ValidatorConstraint()` decorator
4. Register in module providers
5. Use in DTOs with custom decorator
6. Add unit tests for the validator
