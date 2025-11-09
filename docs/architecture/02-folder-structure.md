# Estrutura de Pastas

## 📁 Organização por Feature Module

Cada feature é um módulo autocontido com todas as camadas da Clean Architecture.

## 🗂️ Estrutura Completa

```
src/
├── {feature-name}/              # Ex: auth, users, products, orders
│   │
│   ├── application/             # 📦 APPLICATION LAYER
│   │   ├── use-cases/          # Casos de uso (1 pasta por use case)
│   │   │   ├── create-{entity}/
│   │   │   │   ├── create-{entity}.use-case.ts
│   │   │   │   └── create-{entity}.use-case.spec.ts (opcional aqui)
│   │   │   ├── update-{entity}/
│   │   │   ├── delete-{entity}/
│   │   │   ├── find-{entity}/
│   │   │   └── index.ts        # Exporta todos os use cases
│   │   │
│   │   └── dtos/               # DTOs internos da aplicação
│   │       ├── {action}-input.dto.ts
│   │       ├── {action}-output.dto.ts
│   │       └── index.ts
│   │
│   ├── domain/                  # 🎯 DOMAIN LAYER (núcleo)
│   │   ├── entities/           # Entidades com lógica de negócio
│   │   │   ├── {entity}.entity.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── value-objects/      # Objetos de valor imutáveis
│   │   │   ├── {value-object}.vo.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── interfaces/         # Contratos (abstrações)
│   │   │   ├── {entity}-repository.interface.ts
│   │   │   ├── {service}.interface.ts
│   │   │   └── index.ts
│   │   │
│   │   └── types/              # TypeScript types do domínio
│   │       ├── {entity}-props.type.ts
│   │       ├── {entity}-persistence.type.ts
│   │       └── index.ts
│   │
│   ├── infrastructure/          # 🔧 INFRASTRUCTURE LAYER
│   │   ├── {orm}-{entity}.repository.ts     # Ex: prisma-user.repository.ts
│   │   ├── {orm}-{lookup}.repository.ts     # Ex: prisma-lookup-status.repository.ts
│   │   │
│   │   ├── services/           # Serviços de infraestrutura
│   │   │   ├── {service}.service.ts
│   │   │   └── index.ts
│   │   │
│   │   └── types/              # Types específicos de infraestrutura
│   │       └── index.ts
│   │
│   ├── listener/                # 🎧 EVENT LISTENERS (se o módulo escuta eventos)
│   │   ├── {event-name}/       # 1 pasta por evento
│   │   │   ├── {event-name}.listener.ts
│   │   │   └── __tests__/
│   │   │       ├── unity/
│   │   │       │   └── {event-name}.listener.spec.ts
│   │   │       └── integration/
│   │   │           └── {event-name}.listener.spec.ts
│   │   └── index.ts
│   │
│   ├── presentation/            # 🌐 PRESENTATION LAYER
│   │   ├── controllers/
│   │   │   ├── {feature}.controller.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── dtos/               # DTOs de Request/Response HTTP
│   │   │   ├── create-{entity}.dto.ts
│   │   │   ├── update-{entity}.dto.ts
│   │   │   ├── {entity}-response.dto.ts
│   │   │   └── index.ts
│   │   │
│   │   └── validators/         # Validadores customizados
│   │       ├── {validator-name}.validator.ts
│   │       └── index.ts
│   │
│   ├── errors/                  # ❌ Erros específicos do domínio
│   │   ├── {entity}-not-found.error.ts
│   │   ├── invalid-{field}.error.ts
│   │   └── index.ts
│   │
│   ├── config/                  # ⚙️ Configurações do módulo
│   │   ├── {config-name}.config.ts
│   │   └── index.ts
│   │
│   ├── utilities/               # 🛠️ Utilitários do módulo
│   │   ├── {utility-name}.util.ts
│   │   └── index.ts
│   │
│   ├── types/                   # 📝 Types gerais do módulo
│   │   └── index.ts
│   │
│   ├── __tests__/              # 🧪 TESTES organizados por camada
│   │   ├── unit/
│   │   │   ├── domain/
│   │   │   │   ├── entities/
│   │   │   │   │   └── {entity}.entity.spec.ts
│   │   │   │   └── value-objects/
│   │   │   │       └── {vo}.vo.spec.ts
│   │   │   ├── application/
│   │   │   │   └── use-cases/
│   │   │   │       └── {action}.use-case.spec.ts
│   │   │   ├── presentation/
│   │   │   │   ├── controllers/
│   │   │   │   ├── dtos/
│   │   │   │   └── validators/
│   │   │   ├── errors/
│   │   │   └── utilities/
│   │   │
│   │   ├── integrations/
│   │   │   └── infrastructure/
│   │   │       ├── {repository}.repository.spec.ts
│   │   │       └── services/
│   │   │           └── {service}.service.spec.ts
│   │   │
│   │   ├── e2e/
│   │   │   └── presentation/
│   │   │       └── controllers/
│   │   │           └── {controller}.spec.ts
│   │   │
│   │   └── data/               # Fixtures, factories, helpers
│   │       ├── factories/
│   │       │   └── {entity}.factory.ts
│   │       ├── fixtures/
│   │       │   └── {data}.fixture.ts
│   │       └── helpers/
│   │           └── {helper}.ts
│   │
│   └── {feature}.module.ts     # 📦 NestJS Module
│
├── shared/                      # 🌍 CÓDIGO COMPARTILHADO
│   ├── contracts/              # Contratos globais
│   │   ├── events/             # Eventos de domínio
│   │   │   ├── {event-name}.event.ts
│   │   │   └── index.ts
│   │   └── enums/              # Enums globais
│   │       ├── {enum-name}.enum.ts
│   │       └── index.ts
│   │
│   ├── errors/                 # Erros base/globais
│   │   ├── domain.error.ts     # Base class
│   │   ├── conflict-entity.error.ts
│   │   ├── entity-not-found.error.ts
│   │   └── index.ts
│   │
│   ├── filters/                # Exception filters globais
│   │   ├── domain-exception.filter.ts
│   │   └── index.ts
│   │
│   ├── common/                 # DTOs e utilities comuns
│   │   ├── dtos/
│   │   │   ├── http-response.dto.ts
│   │   │   └── index.ts
│   │   └── types/
│   │       └── index.ts
│   │
│   ├── utilities/              # Utilitários globais
│   │   ├── generate-uuid.util.ts
│   │   ├── is-valid-uuid.util.ts
│   │   └── index.ts
│   │
│   ├── prisma/                 # Serviço Prisma global (exemplo)
│   │   ├── prisma.service.ts
│   │   └── prisma.module.ts
│   │
│   └── __tests__/              # Testes do shared
│       ├── errors/
│       ├── filters/
│       └── utilities/
│
├── config/                      # ⚙️ CONFIGURAÇÃO GLOBAL
│   ├── validations/
│   │   └── env.validation.ts   # Joi schema para env vars
│   └── index.ts
│
├── app.module.ts               # Root module
└── main.ts                     # Bootstrap da aplicação
```

## 📝 Convenções de Nomenclatura

### Arquivos

| Tipo | Nomenclatura | Exemplo |
|------|--------------|---------|
| Entity | `{entity}.entity.ts` | `user.entity.ts` |
| Value Object | `{name}.vo.ts` | `email.vo.ts` |
| Repository | `{orm}-{entity}.repository.ts` | `prisma-user.repository.ts` |
| Use Case | `{action}-{entity}.use-case.ts` | `create-user.use-case.ts` |
| Controller | `{feature}.controller.ts` | `auth.controller.ts` |
| DTO | `{action}-{entity}.dto.ts` | `create-user.dto.ts` |
| Interface | `{name}.interface.ts` | `user-repository.interface.ts` |
| Error | `{description}.error.ts` | `user-not-found.error.ts` |
| Config | `{name}.config.ts` | `jwt-config.ts` |
| Util | `{name}.util.ts` | `generate-uuid.util.ts` |
| Test | `{name}.spec.ts` | `user.entity.spec.ts` |

### Classes

| Tipo | Nomenclatura | Exemplo |
|------|--------------|---------|
| Entity | `{Entity}` | `User`, `Product` |
| Value Object | `{Name}Vo` | `EmailVo`, `PasswordVo` |
| Repository | `{Orm}{Entity}Repository` | `PrismaUserRepository` |
| Use Case | `{Action}{Entity}UseCase` | `CreateUserUseCase` |
| Controller | `{Feature}Controller` | `AuthController` |
| DTO | `{Action}{Entity}Dto` | `CreateUserDto` |
| Interface | `I{Name}Repository/Service` | `IUserRepository` |
| Error | `{Description}Error` | `UserNotFoundError` |
| Service | `{Name}Service` | `JwtService` |

### Pastas

| Tipo | Nomenclatura | Exemplo |
|------|--------------|---------|
| Feature | `kebab-case` | `auth`, `user-profile` |
| Use Case | `{action}-{entity}` | `create-user`, `update-password` |

## 🎯 Onde Colocar Cada Arquivo

### ✅ Lógica de Negócio Pura → Domain

```
domain/entities/user.entity.ts
domain/value-objects/email.vo.ts
domain/interfaces/user-repository.interface.ts
```

### ✅ Orquestração de Fluxos → Application

```
application/use-cases/sign-up/sign-up.use-case.ts
application/use-cases/sign-in/sign-in.use-case.ts
```

### ✅ Implementações Concretas → Infrastructure

```
infrastructure/prisma-user.repository.ts
infrastructure/services/bcrypt-hash.service.ts
infrastructure/services/jwt.service.ts
```

### ✅ Interface HTTP → Presentation

```
presentation/controllers/auth.controller.ts
presentation/dtos/create-user.dto.ts
presentation/validators/is-older.validator.ts
```

### ✅ Erros de Domínio → errors/

```
errors/user-not-found.error.ts
errors/invalid-credentials.error.ts
```

### ✅ Testes → __tests__/

```
__tests__/unit/domain/entities/user.entity.spec.ts
__tests__/integrations/infrastructure/prisma-user.repository.spec.ts
__tests__/e2e/presentation/controllers/auth.controller.spec.ts
```

### ✅ Event Listeners → listener/

```
listener/user-created/user-created.listener.ts
listener/password-reset/password-reset.listener.ts
```

## 📦 Exemplo Completo: Auth Module

```
src/auth/
├── application/
│   ├── use-cases/
│   │   ├── sign-up/
│   │   │   └── sign-up.use-case.ts
│   │   ├── sign-in/
│   │   │   └── sign-in.use-case.ts
│   │   └── index.ts
│   └── dtos/
│       └── sign-in-output.dto.ts
│
├── domain/
│   ├── entities/
│   │   ├── user.entity.ts
│   │   └── active-user-token.entity.ts
│   ├── value-objects/
│   │   ├── email.vo.ts
│   │   └── password.vo.ts
│   └── interfaces/
│       ├── auth-repository.interface.ts
│       └── hash-password.interface.ts
│
├── infrastructure/
│   ├── prisma-user.repository.ts
│   └── services/
│       ├── bcrypt-hash-password.service.ts
│       └── jwt.service.ts
│
├── presentation/
│   ├── controllers/
│   │   └── auth.controller.ts
│   ├── dtos/
│   │   ├── create-user.dto.ts
│   │   └── login-user.dto.ts
│   └── validators/
│       └── is-older.validator.ts
│
├── errors/
│   ├── invalid-credentials.error.ts
│   └── user-not-found.error.ts
│
├── config/
│   └── jwt-config.ts
│
├── __tests__/
│   ├── unit/
│   │   ├── domain/entities/user.entity.spec.ts
│   │   └── application/use-cases/sign-up.use-case.spec.ts
│   └── e2e/
│       └── presentation/controllers/auth.controller.spec.ts
│
└── auth.module.ts
```

## 📦 Exemplo Completo: Notification Module (Event-Driven)

```
src/notification/
├── listener/                   # 🎧 EVENT LISTENERS
│   ├── user-created/
│   │   ├── user-created.listener.ts
│   │   └── __tests__/
│   │       ├── unity/
│   │       │   └── user-created-listener.spec.ts
│   │       └── integration/
│   │           └── user-created-listener.spec.ts
│   │
│   ├── password-update-token/
│   │   ├── password-update-token.listener.ts
│   │   └── __tests__/
│   │
│   ├── resend-activation-token/
│   │   ├── resend-activation-token.listener.ts
│   │   └── __tests__/
│   │
│   └── index.ts
│
├── infrastructure/
│   └── services/
│       ├── email-composer/
│       │   ├── email-composer.service.ts
│       │   └── __tests__/
│       └── mail/
│           ├── mail.service.ts
│           └── __tests__/
│
├── domain/
│   ├── interfaces/
│   │   └── email-service.interface.ts
│   └── types/
│       ├── activation-email-payload.type.ts
│       └── send-email-payload.type.ts
│
├── config/
│   └── email-config.ts
│
└── notification.module.ts
```

**Características do Notification Module:**
- 🎧 Escuta eventos de outros módulos
- 📧 Envia emails em resposta a eventos
- 🔀 Desacoplado do auth module via eventos
- ✅ Testes para cada listener

## 🚨 Erros Comuns de Organização

### ❌ Erro #1: Misturar Camadas

```
src/users/
├── user.entity.ts          # Domain
├── user.controller.ts      # Presentation
├── user.repository.ts      # Infrastructure
└── create-user.dto.ts      # Presentation
```

✅ **Correto:** Separar em camadas distintas

### ❌ Erro #2: Testes Fora do Módulo

```
test/
└── users/
    └── user.spec.ts
```

✅ **Correto:** Testes dentro de `__tests__/` do módulo

### ❌ Erro #3: Shared Muito Grande

Evite colocar tudo em shared. Só o que é realmente compartilhado.

❌ Ruim:
```
shared/
├── user-helpers.ts         # Específico de users!
└── product-utils.ts        # Específico de products!
```

✅ Bom:
```
shared/
├── errors/domain.error.ts  # Realmente compartilhado
└── utilities/uuid.util.ts  # Realmente compartilhado
```

---

**Próximo:** [03-design-patterns.md](./03-design-patterns.md) - Padrões de design implementados
