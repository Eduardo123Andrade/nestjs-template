# Guia de Arquitetura e Padrões de Desenvolvimento

> **📌 IMPORTANTE PARA IAs:** Este diretório contém o padrão arquitetural completo que deve ser seguido ao trabalhar neste projeto ou ao criar projetos similares. Leia todos os arquivos em ordem numérica.

## 🎯 Objetivo

Este guia documenta a **Clean Architecture + Domain-Driven Design (DDD)** implementada neste projeto, fornecendo templates, exemplos e diretrizes para garantir consistência e qualidade.

## 📚 Índice de Documentos

Leia os documentos na ordem listada para compreensão completa:

### 1️⃣ Fundamentos
- **[01-clean-architecture.md](./01-clean-architecture.md)**
  - Conceitos fundamentais de Clean Architecture
  - Regra de dependência
  - Diagrama de camadas
  - Princípios de independência

### 2️⃣ Estrutura
- **[02-folder-structure.md](./02-folder-structure.md)**
  - Organização de pastas por feature
  - Convenções de nomenclatura
  - Onde colocar cada tipo de arquivo

### 3️⃣ Padrões de Design
- **[03-design-patterns.md](./03-design-patterns.md)**
  - Repository Pattern + Dependency Inversion
  - Entity Pattern (com factory methods)
  - Value Object Pattern (imutabilidade)
  - Use Case Pattern (orquestração)
  - Event-Driven Pattern (desacoplamento)

### 4️⃣ Camadas da Aplicação
- **[04-layers.md](./04-layers.md)**
  - Domain Layer (lógica de negócio pura)
  - Application Layer (casos de uso)
  - Infrastructure Layer (implementações)
  - Presentation Layer (interface externa)

### 5️⃣ Configuração do Projeto
- **[05-configuration.md](./05-configuration.md)**
  - package.json (scripts essenciais)
  - TypeScript, ESLint, Prettier
  - Husky, lint-staged, commitlint
  - Jest (testes)
  - Validação de ambiente (Joi)

### 6️⃣ Metodologias de Desenvolvimento
- **[06-methodologies.md](./06-methodologies.md)**
  - Test-Driven Development (TDD)
  - Conventional Commits
  - Git Workflow e Branch Strategy

### 7️⃣ Estratégia de Testes
- **[07-testing-strategy.md](./07-testing-strategy.md)**
  - Pirâmide de testes
  - Templates de testes (Unit, Integration, E2E)
  - Estrutura de arquivos de teste
  - Boas práticas

### 8️⃣ Checklist de Implementação
- **[08-implementation-checklist.md](./08-implementation-checklist.md)**
  - Passo a passo completo para implementar features
  - Do planejamento ao deploy
  - Quality assurance

### 9️⃣ Princípios SOLID
- **[09-solid-principles.md](./09-solid-principles.md)**
  - Single Responsibility Principle
  - Open/Closed Principle
  - Liskov Substitution Principle
  - Interface Segregation Principle
  - Dependency Inversion Principle
  - Exemplos práticos ✅/❌

### 🔟 Dicas e Referências
- **[10-tips-and-references.md](./10-tips-and-references.md)**
  - Dicas finais
  - Próximos passos
  - Links de referência
  - Lições aprendidas

## 🤖 Instruções para IAs

### Como usar este guia:

1. **Leia na ordem:** Os documentos são progressivos. Comece pelo 01 e vá até o 10.

2. **Consulte durante o trabalho:**
   - Precisa criar uma entidade? → Veja `03-design-patterns.md` (Entity Pattern)
   - Precisa adicionar um use case? → Veja `03-design-patterns.md` (Use Case Pattern)
   - Precisa organizar arquivos? → Veja `02-folder-structure.md`
   - Precisa escrever testes? → Veja `07-testing-strategy.md`

3. **Sempre siga os padrões:**
   - ✅ Use factory methods em entities
   - ✅ Use interfaces para dependency injection
   - ✅ Mantenha o domain layer puro (zero dependências externas)
   - ✅ Siga a estrutura de pastas estabelecida
   - ✅ Escreva testes para tudo

4. **Use o checklist:**
   - Ao implementar uma nova feature, siga o `08-implementation-checklist.md`

5. **Princípios inegociáveis:**
   - Clean Architecture é OBRIGATÓRIA
   - SOLID principles devem ser respeitados
   - TDD é a metodologia padrão
   - Conventional Commits é obrigatório
   - Cobertura de testes > 80%

## 📊 Stack Técnico

- **Framework:** NestJS
- **Language:** TypeScript (strict mode)
- **ORM:** Prisma
- **Database:** PostgreSQL
- **Auth:** JWT + BCrypt
- **Validation:** class-validator + class-transformer + Joi
- **Email:** @nestjs-modules/mailer + Nodemailer
- **Events:** @nestjs/event-emitter
- **Testing:** Jest + ts-jest + supertest
- **Linting:** ESLint + Prettier
- **Git Hooks:** Husky + lint-staged + commitlint

## 🎯 Regras de Ouro

1. **Domain First:** Sempre comece pela camada de domínio
2. **Zero Dependências no Domain:** O domínio não pode importar nada de fora
3. **Interfaces sobre Implementações:** Sempre injete via interfaces usando tokens
4. **Imutabilidade:** Value Objects e propriedades de entities devem ser readonly
5. **Factory Methods:** Use `create()` e `fromPersisted()` em vez de `new`
6. **Um Use Case por Operação:** Cada operação de negócio = 1 classe de use case
7. **Testes Primeiro:** Escreva o teste antes da implementação (TDD)
8. **Eventos para Desacoplamento:** Use eventos em vez de chamadas diretas entre módulos

## 🚨 Anti-Patterns a Evitar

❌ Importar infraestrutura no domain
❌ Usar `new ClassName()` diretamente (use factories)
❌ Injetar classes concretas (use interfaces + tokens)
❌ Colocar lógica de negócio em controllers
❌ Colocar lógica de negócio em repositories
❌ Usar `any` no TypeScript
❌ Commits sem conventional format
❌ Código sem testes

## 📖 Como Ler Este Guia

```
Para entender a arquitetura:
  → Leia 01, 02, 03, 04

Para configurar um projeto novo:
  → Leia 05, 06

Para implementar uma feature:
  → Leia 03, 08

Para escrever testes:
  → Leia 07

Para code review:
  → Verifique contra 08, 09
```

## 🔄 Versionamento

- **Versão:** 1.0.0
- **Última atualização:** 2025-11-06
- **Compatível com:** NestJS 11.x, Prisma 6.x, Node.js 22.x

---

**💡 Lembre-se:** Este não é apenas um guia de estilo, é a arquitetura fundamental do projeto. Desvios devem ser discutidos e documentados.
