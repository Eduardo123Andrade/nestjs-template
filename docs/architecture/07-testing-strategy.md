# Estratégia de Testes

## 📊 Pirâmide de Testes

```
        E2E (10%)
       /          \
      / Integration \
     /    (20%)      \
    /________________\
       Unit (70%)
```

- **70%** Unit Tests (rápidos, isolados, muitos)
- **20%** Integration Tests (médio, alguns)
- **10%** E2E Tests (lentos, poucos, críticos)

## 📁 Estrutura de Testes

```
src/{feature}/__tests__/
├── unit/                    # Mock TUDO
│   ├── domain/
│   │   ├── entities/
│   │   └── value-objects/
│   ├── application/
│   │   └── use-cases/
│   └── presentation/
│       ├── controllers/
│       └── dtos/
│
├── integrations/           # Dependências REAIS
│   └── infrastructure/
│       ├── repositories/
│       └── services/
│
├── e2e/                    # Testa fluxo completo
│   └── presentation/
│       └── controllers/
│
└── data/                   # Helpers
    ├── factories/
    └── fixtures/
```

## 🧪 Templates de Testes

### Unit Test - Entity

```typescript
describe('User Entity', () => {
  describe('create', () => {
    it('should create valid user', () => {
      const user = User.create({
        email: 'test@example.com',
        name: 'Test User',
      })

      expect(user).toBeDefined()
      expect(user.id).toBeDefined()
      expect(user.email.value).toBe('test@example.com')
    })

    it('should throw error when invalid email', () => {
      expect(() => {
        User.create({
          email: 'invalid',
          name: 'Test',
        })
      }).toThrow(InvalidEmailError)
    })
  })
})
```

### Integration Test - Repository

```typescript
describe('PrismaUserRepository Integration', () => {
  let repository: PrismaUserRepository
  let prisma: PrismaService

  beforeEach(async () => {
    // Setup
    const module = await Test.createTestingModule({
      providers: [PrismaUserRepository, PrismaService],
    }).compile()

    repository = module.get(PrismaUserRepository)
    prisma = module.get(PrismaService)

    // Limpar DB
    await prisma.user.deleteMany()
  })

  it('should save user to database', async () => {
    const user = User.create({ /* ... */ })

    await repository.save(user)

    const found = await prisma.user.findUnique({
      where: { id: user.id }
    })

    expect(found).toBeDefined()
  })
})
```

### E2E Test - Controller

```typescript
describe('AuthController (e2e)', () => {
  let app: INestApplication

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile()

    app = moduleFixture.createNestApplication()
    await app.init()
  })

  it('POST /auth/sign-up should create user', () => {
    return request(app.getHttpServer())
      .post('/auth/sign-up')
      .send({
        email: 'test@example.com',
        password: 'Test@1234',
        name: 'Test User',
      })
      .expect(201)
  })
})
```

---

**Próximo:** [08-implementation-checklist.md](./08-implementation-checklist.md)
