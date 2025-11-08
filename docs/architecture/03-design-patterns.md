# Padrões de Design

Este documento contém templates prontos para implementar os principais padrões de design do projeto.

## 📋 Índice de Padrões

1. [Repository Pattern + Dependency Inversion](#1-repository-pattern--dependency-inversion)
2. [Entity Pattern](#2-entity-pattern)
3. [Value Object Pattern](#3-value-object-pattern)
4. [Use Case Pattern](#4-use-case-pattern)
5. [Event-Driven Pattern](#5-event-driven-pattern)

---

## 1. Repository Pattern + Dependency Inversion

### Passo 1: Defina a Interface no DOMAIN

```typescript
// src/{feature}/domain/interfaces/{entity}-repository.interface.ts

export const {ENTITY}_REPOSITORY_TOKEN = Symbol('I{Entity}Repository')

export interface I{Entity}Repository {
  findById(id: string): Promise<{Entity} | null>
  findByEmail(email: string): Promise<{Entity} | null>
  save(entity: {Entity}): Promise<void>
  update(entity: {Entity}): Promise<void>
  delete(id: string): Promise<void>
}
```

**Exemplo Real:**
```typescript
// src/auth/domain/interfaces/auth-repository.interface.ts

export const AUTH_REPOSITORY_TOKEN = Symbol('IAuthRepository')

export interface IAuthRepository {
  findUserByEmail(email: string): Promise<User>
  save(user: User, activeToken: ActiveUserToken): Promise<void>
  activateUser(id: string): Promise<void>
  findUserById(id: string): Promise<User>
}
```

### Passo 2: Implemente no INFRASTRUCTURE

```typescript
// src/{feature}/infrastructure/prisma-{entity}.repository.ts

import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/shared/prisma/prisma.service'
import { I{Entity}Repository } from '../domain/interfaces'
import { {Entity} } from '../domain/entities'
import { EntityNotFoundError } from 'src/shared/errors'

@Injectable()
export class Prisma{Entity}Repository implements I{Entity}Repository {
  constructor(private readonly prismaService: PrismaService) {}

  async findById(id: string): Promise<{Entity} | null> {
    const data = await this.prismaService.{table}.findUnique({
      where: { id },
    })

    if (!data) return null

    return {Entity}.fromPersisted(data)
  }

  async save(entity: {Entity}): Promise<void> {
    const data = entity.toPersistence()

    await this.prismaService.{table}.create({
      data,
    })
  }

  async update(entity: {Entity}): Promise<void> {
    const data = entity.toPersistence()

    await this.prismaService.{table}.update({
      where: { id: data.id },
      data,
    })
  }

  async delete(id: string): Promise<void> {
    await this.prismaService.{table}.delete({
      where: { id },
    })
  }
}
```

### Passo 3: Registre no Module

```typescript
// src/{feature}/{feature}.module.ts

import { Module } from '@nestjs/common'
import { {ENTITY}_REPOSITORY_TOKEN } from './domain/interfaces'
import { Prisma{Entity}Repository } from './infrastructure'

@Module({
  providers: [
    {
      provide: {ENTITY}_REPOSITORY_TOKEN,
      useClass: Prisma{Entity}Repository,
    },
  ],
  exports: [{ENTITY}_REPOSITORY_TOKEN],
})
export class {Feature}Module {}
```

### Passo 4: Injete via Token

```typescript
// src/{feature}/application/use-cases/{action}/{action}.use-case.ts

import { Injectable, Inject } from '@nestjs/common'
import {
  {ENTITY}_REPOSITORY_TOKEN,
  I{Entity}Repository,
} from '../../domain/interfaces'

@Injectable()
export class {Action}UseCase {
  constructor(
    @Inject({ENTITY}_REPOSITORY_TOKEN)
    private readonly repository: I{Entity}Repository,
  ) {}

  async execute(input: {Action}InputDto): Promise<{Action}OutputDto> {
    const entity = await this.repository.findById(input.id)
    // ... lógica
  }
}
```

---

## 2. Entity Pattern

### Template Completo

```typescript
// src/{feature}/domain/entities/{entity}.entity.ts

import { generateUuid } from 'src/shared/utilities'
import { {ValueObject}Vo } from '../value-objects'

interface {Entity}Props {
  id: string
  email: {Email}Vo
  name: string
  status: {Status}Enum
  createdAt: Date
}

interface Create{Entity}Payload {
  email: string
  name: string
}

interface {Entity}PersistenceData {
  id: string
  email: string
  name: string
  status: string
  createdAt: Date
}

export class {Entity} {
  // 1️⃣ Propriedades READONLY (imutabilidade)
  private readonly _id: string
  private readonly _email: {Email}Vo
  private readonly _name: string
  private _status: {Status}Enum
  private readonly _createdAt: Date

  // 2️⃣ Constructor PRIVADO
  private constructor(props: {Entity}Props) {
    this._id = props.id
    this._email = props.email
    this._name = props.name
    this._status = props.status
    this._createdAt = props.createdAt
  }

  // 3️⃣ Factory Method para CRIAÇÃO
  public static create(payload: Create{Entity}Payload): {Entity} {
    // Validações de negócio
    const email = {Email}Vo.create(payload.email)

    return new {Entity}({
      id: generateUuid(),
      email,
      name: payload.name,
      status: {Status}Enum.ACTIVE,
      createdAt: new Date(),
    })
  }

  // 4️⃣ Factory Method para HIDRATAÇÃO (do banco)
  public static fromPersisted(data: {Entity}PersistenceData): {Entity} {
    return new {Entity}({
      id: data.id,
      email: {Email}Vo.create(data.email),
      name: data.name,
      status: data.status as {Status}Enum,
      createdAt: data.createdAt,
    })
  }

  // 5️⃣ Getters
  public get id(): string {
    return this._id
  }

  public get email(): {Email}Vo {
    return this._email
  }

  public get name(): string {
    return this._name
  }

  public get status(): {Status}Enum {
    return this._status
  }

  public get createdAt(): Date {
    return this._createdAt
  }

  // 6️⃣ Métodos de NEGÓCIO
  public activate(): void {
    if (this._status === {Status}Enum.ACTIVE) {
      throw new AlreadyActiveError()
    }
    this._status = {Status}Enum.ACTIVE
  }

  public deactivate(): void {
    if (this._status === {Status}Enum.INACTIVE) {
      throw new AlreadyInactiveError()
    }
    this._status = {Status}Enum.INACTIVE
  }

  public isActive(): boolean {
    return this._status === {Status}Enum.ACTIVE
  }

  // 7️⃣ Método para PERSISTÊNCIA
  public toPersistence(): {Entity}PersistenceData {
    return {
      id: this._id,
      email: this._email.value,
      name: this._name,
      status: this._status,
      createdAt: this._createdAt,
    }
  }
}
```

---

## 3. Value Object Pattern

### Template Completo

```typescript
// src/{feature}/domain/value-objects/{name}.vo.ts

import { Invalid{Name}Error } from '../../errors'

export class {Name}Vo {
  // 1️⃣ Propriedade READONLY
  private readonly _value: string

  // 2️⃣ Constructor PRIVADO
  private constructor(value: string) {
    this._value = value
  }

  // 3️⃣ Factory Method com VALIDAÇÃO
  public static create(value: string): {Name}Vo {
    if (!this.isValid(value)) {
      throw new Invalid{Name}Error(value)
    }

    return new {Name}Vo(value)
  }

  // 4️⃣ Método de Validação
  private static isValid(value: string): boolean {
    const regex = /^[a-zA-Z0-9]+$/
    return regex.test(value)
  }

  // 5️⃣ Getter
  public get value(): string {
    return this._value
  }

  // 6️⃣ Equality (Value Objects são iguais se valores são iguais)
  public equals(other: {Name}Vo): boolean {
    if (!other) return false
    return this._value === other._value
  }
}
```

**Exemplo Real: EmailVo**
```typescript
// src/auth/domain/value-objects/email.vo.ts

import { InvalidEmailFormatError } from '../../errors'

export class EmailVo {
  private readonly _value: string
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  private constructor(value: string) {
    this._value = value.toLowerCase().trim()
  }

  public static create(email: string): EmailVo {
    if (!this.isValid(email)) {
      throw new InvalidEmailFormatError()
    }

    return new EmailVo(email)
  }

  private static isValid(email: string): boolean {
    return this.EMAIL_REGEX.test(email)
  }

  public get value(): string {
    return this._value
  }

  public equals(other: EmailVo): boolean {
    return this._value === other._value
  }
}
```

---

## 4. Use Case Pattern

### Template Completo

```typescript
// src/{feature}/application/use-cases/{action}/{action}.use-case.ts

import { Injectable, Inject } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import {
  {REPOSITORY}_TOKEN,
  I{Repository},
} from '../../domain/interfaces'
import { {Entity} } from '../../domain/entities'
import { {EventName}Event } from 'src/shared/contracts/events'
import { EventName } from 'src/shared/contracts/enums'

interface {Action}Input {
  // Input properties
}

interface {Action}Output {
  // Output properties
}

@Injectable()
export class {Action}UseCase {
  constructor(
    @Inject({REPOSITORY}_TOKEN)
    private readonly repository: I{Repository},

    private readonly eventEmitter: EventEmitter2, // Se usar eventos
  ) {}

  async execute(input: {Action}Input): Promise<{Action}Output> {
    // 1️⃣ Validar regras de negócio

    // 2️⃣ Buscar entidades necessárias
    const entity = await this.repository.findById(input.id)

    // 3️⃣ Executar lógica de negócio
    entity.doSomething()

    // 4️⃣ Persistir mudanças
    await this.repository.update(entity)

    // 5️⃣ Emitir eventos (se necessário)
    this.eventEmitter.emit(
      EventName.{EVENT_NAME},
      new {EventName}Event(entity.id, entity.data),
    )

    // 6️⃣ Retornar resultado
    return {
      id: entity.id,
      // ... outros dados
    }
  }
}
```

**Exemplo Real: SignUpUseCase**
```typescript
@Injectable()
export class SignUpUseCase {
  constructor(
    @Inject(AUTH_REPOSITORY_TOKEN) private userRepository: IAuthRepository,
    @Inject(HASH_PASSWORD_TOKEN) private hashService: IHashPassword,
    private eventEmitter: EventEmitter2,
  ) {}

  async exec(userDto: CreateUserDto) {
    // Validar se email já existe
    const existingUser = await this.userRepository.findUserByEmail(
      userDto.email,
    )
    if (existingUser) {
      throw new UserAlreadyExistsError()
    }

    // Criar entidade User
    const user = User.create({
      email: userDto.email,
      password: userDto.password,
      name: userDto.name,
      // ...
    })

    // Criar token de ativação
    const token = ActiveUserToken.create(user.id)

    // Persistir
    await this.userRepository.save(user, token)

    // Emitir evento
    this.eventEmitter.emit(
      EventName.USER_CREATED,
      new UserCreatedEvent(user.id, user.email.value, token.token),
    )

    return { message: 'User created successfully' }
  }
}
```

---

## 5. Event-Driven Pattern

### Passo 1: Definir Evento

```typescript
// src/shared/contracts/events/{event-name}.event.ts

export class {EventName}Event {
  constructor(
    public readonly entityId: string,
    public readonly data: string,
    // ... outros dados relevantes
  ) {}
}
```

**Exemplo Real:**
```typescript
// src/shared/contracts/events/user-created.event.ts

export class UserCreatedEvent {
  constructor(
    public readonly userId: string,
    public readonly email: string,
    public readonly name: string,
    public readonly activationToken: string,
  ) {}
}
```

### Passo 2: Adicionar ao Enum

```typescript
// src/shared/contracts/enums/event-name.enum.ts

export enum EventName {
  USER_CREATED = 'USER_CREATED',
  {EVENT_NAME} = '{EVENT_NAME}',
}
```

### Passo 3: Emitir no Use Case

```typescript
this.eventEmitter.emit(
  EventName.{EVENT_NAME},
  new {EventName}Event(id, data),
)
```

### Passo 4: Criar Listener

```typescript
// src/{feature}/listener/{event-name}/{event-name}.listener.ts

import { Injectable } from '@nestjs/common'
import { OnEvent } from '@nestjs/event-emitter'
import { EventName } from 'src/shared/contracts/enums'
import { {EventName}Event } from 'src/shared/contracts/events'

@Injectable()
export class {EventName}Listener {
  constructor(
    private readonly someService: SomeService,
  ) {}

  @OnEvent(EventName.{EVENT_NAME})
  async handle(event: {EventName}Event): Promise<void> {
    // Processar evento
    await this.someService.doSomething(event.entityId)
  }
}
```

**Exemplo Real:**
```typescript
// src/notification/listener/user-created/user-created.listener.ts

@Injectable()
export class UserCreatedListener {
  constructor(
    private composerService: EmailComposerService,
    @Inject(EMAIL_SERVICE_TOKEN) private emailService: IEmailService,
  ) {}

  @OnEvent(EventName.USER_CREATED)
  async handleUserCreatedEvent(event: UserCreatedEvent): Promise<void> {
    const { subject, htmlBody } =
      this.composerService.composeActivationEmail({
        userName: event.name,
        email: event.email,
        token: event.activationToken,
      })

    await this.emailService.send({
      to: event.email,
      subject,
      htmlBody,
    })
  }
}
```

### Passo 5: Registrar Listener no Module

```typescript
// src/{feature}/{feature}.module.ts

@Module({
  providers: [
    {EventName}Listener,
    // ... outros providers
  ],
})
export class {Feature}Module {}
```

---

**Próximo:** [04-layers.md](./04-layers.md) - Detalhes de cada camada da aplicação
