# Technical Stack

## Database & ORM
- **Prisma ORM** with PostgreSQL
- Schema: `prisma/schema.prisma`
- Service: `src/shared/prisma/prisma.service.ts`
- Migrations: Auto-generated in `prisma/migrations/`

**Key Models:**
- User (with relations to UserStatus, ActiveUserToken, UpdatePasswordToken)
- UserStatus (Active/Inactive)
- ActiveUserToken (email verification tokens)
- UpdatePasswordToken (password reset tokens)

## Authentication
- **JWT** via `@nestjs/jwt`
- **BCrypt** for password hashing (10 rounds)
- Token services for activation and password reset
- Configuration: `src/auth/config/jwt-config.ts`

## Validation
- **class-validator** + **class-transformer** for DTO validation
- Custom validators in `src/auth/presentation/validators/`
  - `@IsOlder()`: Validates user is 18+ years old
- **Joi** for environment variable validation (`src/config/validations/env.validation.ts`)

## Email System
- **@nestjs-modules/mailer** with Nodemailer
- Configuration: `src/notification/config/email-config.ts`
- Email composition: `src/notification/infrastructure/services/email-composer/`
- Triggered via event listeners (user registration, password reset)

## Error Handling
- Domain errors extend `DomainError` base class (`src/shared/errors/domain.error.ts`)
- Global exception filter: `src/shared/filters/domain-exception.filter.ts`
- Error categories:
  - `ConflictEntity` → 409
  - `EntityNotFound` → 404
  - `InvalidFormat`, `NoMatchPassword` → 400
  - `InvalidCredential`, `UserIsNotActive`, `ExpiredToken` → 401

## Configuration

### Path Aliases
The project uses TypeScript path aliases:
```typescript
import { User } from 'src/auth/domain/entities/user'
```

Configured in:
- `tsconfig.json`: `"baseUrl": "./"`
- `jest` config: `"moduleNameMapper": { "^src/(.*)$": "<rootDir>/$1" }`

### Environment Files
- `.env`: Production environment variables
- `.env.development`: Development environment variables

Required environment variables (validated via Joi):
- Database connection (DATABASE_URL)
- JWT configuration (JWT_SECRET, JWT_TTL)
- Email SMTP settings (EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASSWORD)

### Module Imports
- **SharedModule**: Exports `PrismaService`, imported globally
- **AuthModule**: Exports all use cases and providers
- **NotificationModule**: Registers event listeners

### Dependency Injection Tokens
Use Symbol tokens for dependency injection to avoid circular dependencies:

```typescript
export const AUTH_REPOSITORY_TOKEN = Symbol('IAuthRepository')
export const HASH_PASSWORD_TOKEN = Symbol('IHashPassword')
export const JWT_TOKEN = Symbol('IAuthTokenService')
export const EMAIL_SERVICE_TOKEN = Symbol('IEmailService')
```

### Git Workflow
- **Commitlint** enforces conventional commits
- **Husky** + **lint-staged** runs linting on pre-commit
- Commit format: `type(scope): message` (max 200 chars)
- Common types: `feat`, `fix`, `chore`, `test`, `docs`, `refactor`

### Node Version
Requires **Node.js >= 22.x** (specified in `package.json` engines)
