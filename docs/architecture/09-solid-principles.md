# Princípios SOLID

## 1️⃣ Single Responsibility Principle (SRP)

**Uma classe deve ter apenas uma razão para mudar.**

### ❌ Errado

```typescript
class UserService {
  async createUser(data) { /* ... */ }
  async sendWelcomeEmail(user) { /* ... */ }
  async generatePDF(user) { /* ... */ }
  async logActivity(user) { /* ... */ }
}
```

### ✅ Correto

```typescript
class CreateUserUseCase {
  async execute(data) { /* apenas criar usuário */ }
}

class SendWelcomeEmailUseCase {
  async execute(user) { /* apenas enviar email */ }
}
```

## 2️⃣ Open/Closed Principle (OCP)

**Aberto para extensão, fechado para modificação.**

### ❌ Errado

```typescript
class NotificationService {
  async send(type: string, data: any) {
    if (type === 'email') {
      // send email
    } else if (type === 'sms') {
      // send sms
    }
    // Precisa modificar sempre que adicionar novo tipo!
  }
}
```

### ✅ Correto

```typescript
interface INotificationService {
  send(data: NotificationData): Promise<void>
}

class EmailNotificationService implements INotificationService {
  async send(data: NotificationData) { /* ... */ }
}

class SmsNotificationService implements INotificationService {
  async send(data: NotificationData) { /* ... */ }
}

// Adicionar novo tipo = criar nova classe (extensão)
class PushNotificationService implements INotificationService {
  async send(data: NotificationData) { /* ... */ }
}
```

## 3️⃣ Liskov Substitution Principle (LSP)

**Subtipos devem ser substituíveis por seus tipos base.**

### ✅ Correto

```typescript
const service: INotificationService = new EmailNotificationService()
// Pode trocar sem quebrar código
const service: INotificationService = new SmsNotificationService()
```

## 4️⃣ Interface Segregation Principle (ISP)

**Muitas interfaces específicas são melhores que uma geral.**

### ❌ Errado

```typescript
interface IUserRepository {
  findById(id: string): Promise<User>
  findAll(): Promise<User[]>
  save(user: User): Promise<void>
  delete(id: string): Promise<void>
  updateEmail(id: string, email: string): Promise<void>
  updatePassword(id: string, password: string): Promise<void>
  // ... 20 outros métodos que nem sempre são usados
}
```

### ✅ Correto

```typescript
interface IUserReader {
  findById(id: string): Promise<User>
  findAll(): Promise<User[]>
}

interface IUserWriter {
  save(user: User): Promise<void>
  delete(id: string): Promise<void>
}

class ReadOnlyUserService {
  constructor(private reader: IUserReader) {}
  // Não precisa de todos os métodos de write!
}
```

## 5️⃣ Dependency Inversion Principle (DIP)

**Dependa de abstrações, não de implementações concretas.**

### ❌ Errado

```typescript
class CreateUserUseCase {
  constructor(private repo: PrismaUserRepository) {}
  // Acoplado ao Prisma!
}
```

### ✅ Correto

```typescript
class CreateUserUseCase {
  constructor(
    @Inject(USER_REPO_TOKEN)
    private repo: IUserRepository  // Interface!
  ) {}
  // Pode trocar implementação facilmente
}
```

---

**Próximo:** [10-tips-and-references.md](./10-tips-and-references.md)
