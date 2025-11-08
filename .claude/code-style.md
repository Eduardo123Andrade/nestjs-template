# Code Style & Conventions

## General Principles

- **Readonly Properties**: Domain entities use readonly properties to enforce immutability
- **Factory Pattern**: Prefer static factory methods over constructors
- **Dependency Injection**: Always use interface tokens, never concrete classes in constructors
- **Error Handling**: Throw domain errors, not generic Error instances
- **Async/Await**: Use throughout, avoid callbacks
- **Type Safety**: Leverage TypeScript types, avoid `any` where possible
- **Validation**: Validate at boundaries (DTOs) and in value objects

## Naming Conventions

### Files
- Use kebab-case for file names: `sign-up.use-case.ts`
- Entity files: `user.entity.ts`
- DTOs: `create-user.dto.ts`
- Tests: `user.entity.spec.ts`

### Classes and Interfaces
- Use PascalCase for class names: `SignUpUseCase`, `User`, `CreateUserDto`
- Prefix interfaces with `I`: `IAuthRepository`
- Use descriptive names that indicate purpose

### Variables and Functions
- Use camelCase: `userRepository`, `findByEmail()`
- Boolean variables should be prefixed: `isActive`, `hasPermission`
- Avoid abbreviations unless widely understood

## Code Organization

### Import Order
1. External dependencies (NestJS, etc.)
2. Internal absolute imports (`src/...`)
3. Relative imports (`../`, `./`)

### Class Organization
1. Properties (readonly first, then regular)
2. Constructor
3. Public methods
4. Private methods

## Best Practices

### DTOs
- Always add validation decorators (`@IsEmail()`, `@IsNotEmpty()`, etc.)
- Add `@ApiProperty()` decorators with descriptions and examples
- Keep DTOs focused on a single purpose

### Entities
- Keep business logic in entities, not in use cases
- Use factory methods for creation: `User.create()`, `User.fromPersisted()`
- Implement `toPersistence()` for database mapping
- Use readonly properties to prevent mutation

### Use Cases
- One use case per business operation
- Inject dependencies via constructor using tokens
- Keep use cases focused and single-responsibility
- Return application DTOs, not domain entities

### Repositories
- Define interfaces in domain layer
- Implement in infrastructure layer
- Use dependency inversion principle
- Work with domain entities, not Prisma models

### Error Handling
- Create specific domain errors for different scenarios
- Extend `DomainError` base class
- Throw errors from domain/application layers
- Handle errors in global exception filter

## Documentation

- Add JSDoc comments for public APIs
- Document complex business logic
- Keep comments up-to-date with code changes
- Use self-documenting code where possible

## Git Commits

Follow conventional commits format:
```
type(scope): message

feat: new feature
fix: bug fix
chore: maintenance task
test: add or update tests
docs: documentation changes
refactor: code refactoring
```

Maximum 200 characters per commit message.
