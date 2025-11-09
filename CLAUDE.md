# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Template_example Backend** is a NestJS application implementing Clean Architecture principles. The codebase follows a layered architecture with clear separation between domain, application, infrastructure, and presentation layers.

### Tech Stack
- **Framework**: NestJS (Node.js >= 22.x)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT + BCrypt
- **Validation**: class-validator + class-transformer
- **Email**: @nestjs-modules/mailer with Nodemailer
- **Testing**: Jest
- **Code Quality**: ESLint + Prettier + Husky + Commitlint

## Quick Start

```bash
# Install dependencies
yarn install

# Start database
yarn docker:up

# Run migrations and seed
yarn prisma:migrate:dev
yarn prisma:seed

# Start development server
yarn start:dev
```

## Documentation Index

For detailed information about specific topics, see:

### 📚 Core Documentation

- **[Development Commands](./.claude/commands.md)** - All available commands for development, testing, and database management
- **[Architecture](./.claude/architecture.md)** - Clean Architecture layers, directory structure, and key design patterns
- **[Technical Stack](./.claude/technical-stack.md)** - Database, authentication, validation, email system, error handling, and configuration
- **[Testing Strategy](./.claude/testing.md)** - Test organization, helpers, and guidelines
- **[Development Workflows](./.claude/workflows.md)** - Step-by-step guides for common development tasks
- **[Code Style & Conventions](./.claude/code-style.md)** - Coding standards, naming conventions, and best practices

### 📖 Additional Documentation

- **[Architecture Docs](./docs/architecture/)** - In-depth architectural documentation
  - Clean Architecture principles
  - Folder structure
  - Design patterns
  - SOLID principles
  - Implementation checklists

## Key Features

### Current Modules
- **Authentication Module**: User registration, login, email verification, password reset
- **Notification Module**: Email notifications triggered by events
- **Health Check Module**: API health status endpoint

### Architecture Highlights

```
📁 Feature Module (e.g., auth/)
├── 📁 presentation/      # HTTP layer (controllers, DTOs, validators)
├── 📁 application/       # Business logic (use cases, DTOs)
├── 📁 domain/           # Core logic (entities, value objects, interfaces)
└── 📁 infrastructure/   # External integrations (repositories, services)
```

### Design Patterns in Use
- **Use Case Pattern**: Each business operation is a separate class
- **Repository Pattern**: Domain interfaces, infrastructure implementations
- **Value Objects**: Immutable objects with validation (EmailVo, PasswordVo)
- **Factory Pattern**: Static factory methods for entity creation
- **Event-Driven Architecture**: Decoupled features using event emitters

## Important Notes

⚠️ **Before Making Changes:**
- Read [Code Style & Conventions](./.claude/code-style.md)
- Check [Development Workflows](./.claude/workflows.md) for the task you're doing
- Ensure tests pass: `yarn test`
- Run linting: `yarn lint`

⚠️ **Always:**
- Use dependency injection tokens (Symbols) for abstractions
- Write domain logic in entities, not use cases
- Add validation decorators to DTOs
- Add OpenAPI decorators for API documentation
- Write tests for new features
- Follow conventional commit format

## Project Structure

```
template_example-backend/
├── src/
│   ├── auth/              # Authentication module
│   ├── notification/      # Notification module
│   ├── health-check/      # Health check module
│   ├── shared/           # Shared utilities, errors, filters
│   └── config/           # Configuration files
├── prisma/               # Database schema and migrations
├── docs/                 # Additional documentation
├── .claude/              # Claude Code documentation
└── CLAUDE.md            # This file
```

## Getting Help

- **Commands**: See [Development Commands](./.claude/commands.md)
- **Architecture Questions**: See [Architecture](./.claude/architecture.md)
- **How to implement X**: See [Development Workflows](./.claude/workflows.md)
- **Coding Standards**: See [Code Style](./.claude/code-style.md)
- **Testing**: See [Testing Strategy](./.claude/testing.md)

## Contributing

1. Follow the architecture and patterns documented here
2. Write tests for new features
3. Run `yarn lint` and `yarn test` before committing
4. Use conventional commit messages
5. Update documentation when adding new features or changing behavior
