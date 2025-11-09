# Camadas da Aplicação

Detalhes sobre cada camada da Clean Architecture.

## 🎯 Domain Layer (Camada de Domínio)

### Responsabilidade
Conter TODA a lógica de negócio da aplicação.

### Regras Estritas
- ❌ **NUNCA** importar de outras camadas
- ❌ **NUNCA** depender de frameworks ou libs externas
- ❌ **NUNCA** conhecer detalhes de infraestrutura
- ✅ Apenas lógica de negócio pura
- ✅ Entities, Value Objects, Interfaces

### O que vai aqui

#### Entities
Objetos com identidade única e comportamento de negócio.

**Características:**
- Tem um ID único
- Contém lógica de negócio
- Pode mudar de estado
- É mutável (mas propriedades são readonly)

#### Value Objects
Objetos sem identidade, definidos apenas por seus valores.

**Características:**
- Sem ID
- Imutáveis (readonly)
- Validam-se na criação
- Igualdade por valor

#### Interfaces
Contratos que definem o que a infraestrutura deve implementar.

**Tipos:**
- `IRepository` - Persistência
- `IService` - Serviços externos
- `IHashPassword`, `ITokenService`, etc.

#### Types
TypeScript types específicos do domínio.

---

## 📦 Application Layer (Camada de Aplicação)

### Responsabilidade
Orquestrar os casos de uso da aplicação.

### Regras
- ✅ Pode usar Domain Layer
- ❌ Não deve conhecer detalhes de Infrastructure
- ✅ Injeta dependências via INTERFACES
- ✅ Emite eventos de domínio
- ❌ Não contém lógica de negócio (isso é do Domain)

### O que vai aqui

#### Use Cases
Um use case = uma operação de negócio completa.

**Exemplo de use cases:**
- CreateUserUseCase
- UpdateUserProfileUseCase
- DeleteUserUseCase
- AuthenticateUserUseCase

**Responsabilidades:**
1. Validar entrada (opcional, geralmente DTOs fazem isso)
2. Buscar entidades via repositórios
3. Orquestrar chamadas ao domínio
4. Persistir mudanças
5. Emitir eventos
6. Retornar resultado

#### Application DTOs
DTOs internos usados entre use cases.

---

## 🔧 Infrastructure Layer (Camada de Infraestrutura)

### Responsabilidade
Implementar as interfaces definidas no Domain.

### Regras
- ✅ Implementa interfaces do Domain
- ✅ Pode usar libs externas (Prisma, Axios, etc.)
- ✅ Conhece detalhes técnicos
- ✅ Converte entre Domain e External Models

### O que vai aqui

#### Repositories
Implementações concretas de `IRepository`.

**Responsabilidades:**
- Converter Entity ↔ Database Model
- Executar queries no banco
- Lidar com erros de banco
- Retornar entities do Domain

#### Services
Implementações de serviços externos.

**Exemplos:**
- `BcryptHashPassword implements IHashPassword`
- `JwtService implements ITokenService`
- `SendGridEmailService implements IEmailService`

---

## 🌐 Presentation Layer (Camada de Apresentação)

### Responsabilidade
Interface com o mundo externo (HTTP, CLI, GraphQL, etc.).

### Regras
- ✅ Recebe requisições
- ✅ Valida entrada (DTOs com class-validator)
- ✅ Chama Use Cases
- ✅ Formata resposta
- ❌ Não contém lógica de negócio

### O que vai aqui

#### Controllers
Endpoints HTTP.

**Responsabilidades:**
- Receber request
- Validar DTO
- Chamar use case
- Retornar response formatado

#### DTOs (Request/Response)
Objetos de transferência de dados para HTTP.

**Com decorators:**
- `@IsString()`, `@IsEmail()` - Validação
- `@ApiProperty()` - Documentação Swagger
- `@Transform()` - Transformações

#### Validators
Validadores customizados para class-validator.

**Exemplo:**
```typescript
@ValidatorConstraint({ name: 'IsOlder', async: false })
export class IsOlderConstraint implements ValidatorConstraintInterface {
  validate(birthday: Date) {
    const age = calculateAge(birthday)
    return age >= 18
  }
}
```

---

## 🔄 Fluxo Entre Camadas

### Exemplo: Criar Usuário

```
1. POST /users (HTTP Request)
   ↓
2. Presentation: UserController
   - Recebe CreateUserDto
   - Valida com class-validator
   ↓
3. Application: CreateUserUseCase
   - Busca no repositório (via interface)
   - Cria entity User (Domain)
   - Persiste via repositório
   - Emite UserCreatedEvent
   ↓
4. Infrastructure: PrismaUserRepository
   - Converte User → PrismaModel
   - Salva no banco
   ↓
5. Event: UserCreatedListener
   - Envia email de boas-vindas
   ↓
6. Presentation: Response
   - Retorna 201 Created
```

---

**Próximo:** [05-configuration.md](./05-configuration.md) - Configuração completa do projeto
