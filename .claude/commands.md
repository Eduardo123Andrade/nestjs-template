# Development Commands

## Setup

```bash
yarn install                    # Install dependencies
yarn docker:up                  # Start Docker services (Postgres, etc.)
yarn prisma:migrate:dev         # Run database migrations
yarn prisma:seed                # Seed database with initial data
yarn prisma:generate            # Generate Prisma client
```

## Running the Application

```bash
yarn start:dev                  # Development mode with hot-reload
yarn start                      # Standard mode
yarn start:debug                # Debug mode with inspector
yarn start:prod                 # Production mode (requires build)
yarn build                      # Build for production
```

## Testing

```bash
yarn test                       # Run all unit tests
yarn test:watch                 # Run tests in watch mode
yarn test:cov                   # Generate coverage report
yarn test:e2e                   # Run end-to-end tests
yarn test:ci                    # Full CI test flow (Docker + migrations + seed + tests)
yarn pretest                    # Runs before tests: docker:down → docker:up → migrate → seed
```

**Running Single Test File:**
```bash
yarn test path/to/test.spec.ts
yarn test:watch path/to/test.spec.ts  # Watch mode for specific file
```

## Code Quality

```bash
yarn lint                       # Run ESLint and fix issues
yarn eslint:check               # Check for linting errors
yarn eslint:fix                 # Fix linting errors
yarn format                     # Format code with Prettier
yarn prettier:check             # Check formatting
yarn prettier:write             # Format all files
```

## Database

```bash
yarn docker:up                  # Start database container
yarn docker:down                # Stop database container
yarn prisma:migrate:dev         # Create and apply migration
yarn prisma:seed                # Seed database
yarn prisma:generate            # Regenerate Prisma client after schema changes
```
