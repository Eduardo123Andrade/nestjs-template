# Clean Architecture (Arquitetura Limpa)

## 🎯 O que é Clean Architecture?

Clean Architecture é um padrão arquitetural criado por Robert C. Martin (Uncle Bob) que visa criar sistemas:
- **Independentes de frameworks**
- **Testáveis**
- **Independentes de UI**
- **Independentes de banco de dados**
- **Independentes de qualquer agente externo**

## 🏛️ Princípios Fundamentais

### 1. Independência de Frameworks

A lógica de negócio não deve depender de frameworks como NestJS, Express, etc.

**Por quê?** Você deve poder trocar o framework sem reescrever seu negócio.

### 2. Testabilidade

As regras de negócio podem ser testadas sem UI, banco de dados, servidor web ou qualquer elemento externo.

**Por quê?** Testes rápidos e confiáveis sem dependências pesadas.

### 3. Independência de UI

A UI pode mudar facilmente sem alterar o resto do sistema.

**Por quê?** Trocar de REST para GraphQL, de web para mobile, sem dor.

### 4. Independência de Database

Você pode trocar Oracle por MongoDB, SQL por NoSQL, sem afetar as regras de negócio.

**Por quê?** Decisões de infraestrutura não devem afetar o core do negócio.

### 5. Independência de Agentes Externos

Suas regras de negócio não sabem nada sobre o mundo externo.

**Por quê?** Mudanças em APIs externas, serviços de email, etc., não quebram seu core.

## 📊 Diagrama de Camadas

```
┌───────────────────────────────────────────────────────────┐
│                                                           │
│                  PRESENTATION LAYER                       │
│         (Controllers, DTOs, Validators)                   │
│         - HTTP/GraphQL/CLI                                │
│         - Input/Output formatting                         │
│                                                           │
└──────────────────────┬────────────────────────────────────┘
                       │
                       ↓ depends on
┌───────────────────────────────────────────────────────────┐
│                                                           │
│                  APPLICATION LAYER                        │
│              (Use Cases, App DTOs)                        │
│              - Business logic orchestration               │
│              - Event emission                             │
│                                                           │
└──────────────────────┬────────────────────────────────────┘
                       │
                       ↓ depends on
┌───────────────────────────────────────────────────────────┐
│                                                           │
│                    DOMAIN LAYER                           │
│     (Entities, Value Objects, Interfaces)                 │
│     - Pure business logic                                 │
│     - ZERO external dependencies                          │
│     - Heart of the application                            │
│                                                           │
└───────────────────────────────────────────────────────────┘
                       ↑
                       │ implements
┌──────────────────────┴────────────────────────────────────┐
│                                                           │
│                 INFRASTRUCTURE LAYER                      │
│     (Repositories, External Services)                     │
│     - Prisma, TypeORM, Axios                             │
│     - Database, APIs, File system                        │
│                                                           │
└───────────────────────────────────────────────────────────┘
```

## ⚡ A Regra de Dependência

> **REGRA DE OURO:** As dependências sempre apontam para DENTRO, nunca para FORA.

```
Presentation  →  Application  →  Domain  ←  Infrastructure
(depende de)     (depende de)    (núcleo)   (implementa)
```

### O que isso significa na prática:

✅ **Permitido:**
- Presentation pode importar Application
- Application pode importar Domain
- Infrastructure pode importar Domain
- Infrastructure implementa interfaces definidas no Domain

❌ **PROIBIDO:**
- Domain NÃO PODE importar Application
- Domain NÃO PODE importar Infrastructure
- Domain NÃO PODE importar Presentation
- Application NÃO PODE importar Infrastructure diretamente (usa interfaces)

## 🔄 Fluxo de Dados

### Exemplo: Criar um Usuário

```
1. HTTP Request (Presentation)
   ↓
2. Controller recebe e valida DTO
   ↓
3. Controller chama Use Case (Application)
   ↓
4. Use Case orquestra:
   - Valida regras de negócio (Domain)
   - Cria Entity User (Domain)
   - Chama Repository via interface (Domain → Infrastructure)
   ↓
5. Repository implementa a interface (Infrastructure)
   - Converte Entity → Prisma Model
   - Salva no banco
   ↓
6. Use Case emite evento (Application)
   ↓
7. Listener processa evento (outro módulo)
   ↓
8. Response formatado volta (Presentation)
```

## 🎯 Benefícios

### 1. Manutenibilidade
- Mudanças em uma camada não afetam outras
- Código organizado e previsível

### 2. Testabilidade
- Domain e Application podem ser testados sem DB
- Mocks são fáceis (interfaces)

### 3. Flexibilidade
- Trocar de framework: apenas Presentation
- Trocar de DB: apenas Infrastructure
- Trocar de UI: apenas Presentation

### 4. Escalabilidade
- Novas features seguem o mesmo padrão
- Fácil onboarding de novos desenvolvedores

### 5. Independência de Decisões
- Pode adiar decisões de infraestrutura
- Foco no negócio primeiro

## 🚨 Erros Comuns

### ❌ Erro #1: Importar Infraestrutura no Domain

```typescript
// ❌ ERRADO
// src/users/domain/entities/user.entity.ts
import { PrismaClient } from '@prisma/client' // NUNCA!

export class User {
  async save() {
    const prisma = new PrismaClient()
    await prisma.user.create({ ... })
  }
}
```

```typescript
// ✅ CORRETO
// src/users/domain/entities/user.entity.ts
export class User {
  // Apenas lógica de negócio
  public activate(): void {
    if (this.isActive) {
      throw new UserAlreadyActiveError()
    }
    this._status = UserStatus.ACTIVE
  }
}

// Repository faz a persistência (Infrastructure)
```

### ❌ Erro #2: Lógica de Negócio no Controller

```typescript
// ❌ ERRADO
@Controller('users')
export class UserController {
  async create(@Body() dto: CreateUserDto) {
    // Lógica de negócio no controller!
    if (dto.age < 18) throw new Error('Underage')
    const hashedPassword = await bcrypt.hash(dto.password, 10)
    await this.prisma.user.create({ ... })
  }
}
```

```typescript
// ✅ CORRETO
@Controller('users')
export class UserController {
  constructor(private createUserUseCase: CreateUserUseCase) {}

  async create(@Body() dto: CreateUserDto) {
    // Apenas chama o use case
    return await this.createUserUseCase.execute(dto)
  }
}
```

### ❌ Erro #3: Use Case Conhecendo Detalhes de Infraestrutura

```typescript
// ❌ ERRADO
export class CreateUserUseCase {
  constructor(private prisma: PrismaService) {} // Concreto!

  async execute(dto: CreateUserDto) {
    await this.prisma.user.create({ ... })
  }
}
```

```typescript
// ✅ CORRETO
export class CreateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY_TOKEN)
    private userRepository: IUserRepository // Interface!
  ) {}

  async execute(dto: CreateUserDto) {
    const user = User.create(dto)
    await this.userRepository.save(user)
  }
}
```

## 📖 Referências

- [The Clean Architecture - Uncle Bob](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Clean Architecture Book - Robert C. Martin](https://www.amazon.com/Clean-Architecture-Craftsmans-Software-Structure/dp/0134494164)

---

**Próximo:** [02-folder-structure.md](./02-folder-structure.md) - Como organizar seus arquivos
