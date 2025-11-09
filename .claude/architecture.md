# Architecture

## Clean Architecture Layers

The application is organized into four distinct layers, with dependencies flowing inward (outer layers depend on inner layers, never the reverse):

```
presentation/ (Controllers, DTOs, Validators)
    ↓
application/ (Use Cases, Application DTOs)
    ↓
domain/ (Entities, Value Objects, Interfaces)
    ↓
infrastructure/ (Repositories, External Services)
```

## Directory Structure by Feature

Each feature module (e.g., `auth/`) contains all four layers:

- **presentation/**: HTTP layer
  - `controllers/`: NestJS controllers handling HTTP requests
  - `dtos/`: Request/response DTOs with validation decorators
  - `validators/`: Custom validation decorators

- **application/**: Business logic orchestration
  - `use-cases/`: Each business operation is a separate use case class
  - `dtos/`: Application-level data transfer objects

- **domain/**: Core business logic
  - `entities/`: Domain entities with business rules (User, ActiveUserToken, etc.)
  - `value-objects/`: Immutable value objects (EmailVo, PasswordVo)
  - `interfaces/`: Repository and service interfaces (abstractions)
  - `types/`: Domain-specific TypeScript types

- **infrastructure/**: External integrations
  - `prisma-*.repository.ts`: Repository implementations using Prisma
  - `services/`: Infrastructure services (JWT, hashing, token generation)

## Key Patterns

### 1. Use Case Pattern
Each business operation is encapsulated in a dedicated injectable class:

```typescript
// Example: src/auth/application/use-cases/sign-up/sign-up.use-case.ts
@Injectable()
export class SignUpUseCase {
  constructor(
    @Inject(AUTH_REPOSITORY_TOKEN) private userRepository: IAuthRepository,
    @Inject(HASH_PASSWORD_TOKEN) private hashService: IHashPassword,
    private eventEmitter: EventEmitter2
  ) {}

  async exec(userDto: CreateUserDto) {
    // Business logic here
  }
}
```

**Use Cases in System:**
- SignUpUseCase
- SignInUseCase
- ActiveUserUseCase
- ResendActiveUserTokenUseCase
- RequestUpdatePasswordTokenUseCase
- UpdatePasswordUseCase

### 2. Repository Pattern with Dependency Inversion

Repositories are defined as interfaces in the domain layer and implemented in the infrastructure layer:

```typescript
// Domain defines the contract
export const AUTH_REPOSITORY_TOKEN = Symbol('IAuthRepository')
export interface IAuthRepository {
  findUserByEmail(email: string): Promise<User>
  save(user: User, activeToken: ActiveUserToken): Promise<void>
}

// Infrastructure implements
export class PrismaUserRepository implements IAuthRepository {
  // Implementation using Prisma
}

// Registered in module
{
  provide: AUTH_REPOSITORY_TOKEN,
  useClass: PrismaUserRepository
}
```

### 3. Value Objects

Value objects encapsulate validation and business rules:

- **EmailVo** (`src/auth/domain/value-objects/email.vo.ts`): Validates email format
- **PasswordVo** (`src/auth/domain/value-objects/password.vo.ts`): Validates password strength, handles hashing

Value objects are immutable and validate on creation.

### 4. Entity Pattern

Entities contain business logic and state transitions:

```typescript
// src/auth/domain/entities/user.entity.ts
export class User {
  public static create(payload: CreateUserPayload): User { }
  public static fromPersisted(payload: UserPersistenceData): User { }

  public ensureIsActive(): boolean { }
  public activeUser(): void { }
  public validatePassword(plain: string, hashService: IHashPassword): Promise<boolean> { }
  public toPersistence() { }
}
```

Entities have:
- Factory methods (`create`, `fromPersisted`)
- Business logic methods
- Persistence mapping methods
- Readonly properties to enforce immutability

### 5. Event-Driven Architecture

Uses `@nestjs/event-emitter` for decoupling features:

```typescript
// Publishing events (in use cases)
this.eventEmitter.emit(EventName.USER_CREATED, new UserCreatedEvent(...))

// Listening to events
@Injectable()
export class UserCreatedListener {
  @OnEvent(EventName.USER_CREATED)
  async handleUserCreatedEvent(event: UserCreatedEvent) {
    // Send activation email
  }
}
```

**Event Contracts:** `src/shared/contracts/events/`
**Event Listeners:** `src/notification/listener/`
