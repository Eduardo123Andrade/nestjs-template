# Testing Strategy

## Test Organization

Tests are organized by layer within each module:

```
src/auth/__tests__/
├── unit/
│   ├── domain/entities/        # Entity business logic
│   ├── domain/value-objects/   # Value object validation
│   └── application/use-cases/  # Use case orchestration
├── integrations/
│   ├── infrastructure/         # Repository implementations
│   └── services/              # Infrastructure services
├── e2e/
│   └── presentation/          # Controller endpoints
└── data/                      # Test fixtures and factories
```

## Test Helpers

- Test factories in `__tests__/data/`
- Mock repositories and services
- Database utilities for integration tests

## Pre-test Hook

The `pretest` script automatically:
1. Stops Docker containers (`docker:down`)
2. Starts fresh containers (`docker:up`)
3. Runs migrations (`prisma:migrate:dev`)
4. Seeds database (`prisma:seed`)

## Running Tests

```bash
# Run all unit tests
yarn test

# Run tests in watch mode
yarn test:watch

# Generate coverage report
yarn test:cov

# Run end-to-end tests
yarn test:e2e

# Full CI test flow
yarn test:ci

# Run specific test file
yarn test path/to/test.spec.ts

# Watch mode for specific file
yarn test:watch path/to/test.spec.ts
```

## Test Guidelines

- **Unit Tests**: Test individual components in isolation with mocked dependencies
- **Integration Tests**: Test repository implementations and infrastructure services with real database
- **E2E Tests**: Test complete request/response flows through controllers
- Always use test factories for creating test data
- Mock external dependencies (databases, APIs) in unit tests
- Use descriptive test names that explain the scenario and expected outcome
